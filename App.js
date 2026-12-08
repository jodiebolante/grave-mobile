// IMPORTS
import * as Linking from 'expo-linking';
import * as ImagePicker from 'expo-image-picker';
import styles from './styles/AppStyles';
import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { decode } from 'base64-arraybuffer';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';

import { CameraView, useCameraPermissions } from 'expo-camera';

import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';


// IMAGE ASSETS
const graveLogo = require('./assets/images/whitescale.png');
const graveBackground = require('./assets/images/grave-background.png');
const cemeteryPhoto = require('./assets/images/cemetery-photo.png');


// HELPERS: SUPABASE ROW -> RECORD
const fmtDate = (d) =>
  d
    ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

const expiryNote = (d) => {
  if (!d) return '';
  const months = Math.round(
    (new Date(d + 'T00:00:00') - new Date()) / (1000 * 60 * 60 * 24 * 30)
  );
  if (months < 0) return 'Contract expired';
  return months >= 12
    ? `${Math.floor(months / 12)} years before expiry`
    : `${months} months before expiry`;
};

const mapGrave = (r) => ({
  id: String(r.id),
  dbId: r.id,
  name: r.occupant,
  birthDate: r.birth_date ? r.birth_date.slice(0, 4) : '',
  deathDate: r.death_date ? r.death_date.slice(0, 4) : '',
  section: r.section,
  plot: r.plot_no,
  status: r.status ? r.status[0].toUpperCase() + r.status.slice(1) : '',
  born: fmtDate(r.birth_date),
  passed: fmtDate(r.death_date),
  burial: fmtDate(r.burial_date),
  location: `Section ${r.section}${r.row_no ? ' | Row ' + r.row_no : ''}`,
  contractEnd: fmtDate(r.contract_end),
  expiryNote: expiryNote(r.contract_end),
  epitaph: r.epitaph || '',
});


// REUSABLE INPUT
const FormInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  editable = true,
}) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#999999"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize="none"
      editable={editable}
    />
  </View>
);


// REUSABLE BUTTON
const MainButton = ({ title, onPress, color = 'navy' }) => (
  <TouchableOpacity
    style={[
      styles.mainButton,
      color === 'green' ? styles.greenButton : styles.navyButton,
    ]}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);


// REUSABLE BACKGROUND
const Background = ({ children }) => (
  <ImageBackground
    source={graveBackground}
    style={styles.background}
    resizeMode="cover"
  >
    <StatusBar barStyle="light-content" />
    {children}
  </ImageBackground>
);


// SEARCH RESULT ITEM
const RecordItem = ({ record, onPress }) => (
  <TouchableOpacity
    style={styles.recordItem}
    onPress={onPress}
    activeOpacity={0.75}
  >
    <Text style={styles.sectionLabel}>SECTION {record.section}</Text>
    <Text style={styles.recordName}>{record.name}</Text>
    <Text style={styles.recordDate}>
      {record.birthDate} - {record.deathDate}
    </Text>
    <Text style={styles.recordPlot}>Plot No. {record.plot}</Text>
  </TouchableOpacity>
);


// BOTTOM NAVIGATION
const BottomNavigation = ({ active, onNavigate }) => {
  const items = [
    { key: 'home', icon: '⌂', label: 'Home' },
    { key: 'map', icon: '◫', label: 'Map' },
    { key: 'qr', icon: '▦', label: 'QR' },
    { key: 'search', icon: '⌕', label: 'Search' },
    { key: 'profile', icon: '♙', label: 'Profile' },
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => (
        <TouchableOpacity
          key={item.key}
          style={styles.navItem}
          onPress={() => onNavigate(item.key)}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.navIconContainer,
              active === item.key && styles.activeNavIcon,
            ]}
          >
            <Text
              style={[
                styles.navIcon,
                active === item.key && styles.activeNavIconText,
              ]}
            >
              {item.icon}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};


// QR RESULT BACKGROUND
const QrResultBackground = ({ children }) => (
  <ImageBackground
    source={cemeteryPhoto}
    style={styles.background}
    resizeMode="cover"
  >
    <StatusBar barStyle="light-content" />
    <View style={styles.qrDim} />
    {children}
  </ImageBackground>
);


// DETAIL ROW
const QrDetailRow = ({ label, value }) => (
  <View style={styles.qrDetailRow}>
    <Text style={styles.qrDetailLabel}>{label}</Text>
    <Text style={styles.qrDetailValue}>{value}</Text>
  </View>
);


// MAIN APP
export default function App() {
  const [screen, setScreen] = useState('welcome');

  // ACCOUNT STATES
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // PROFILE PHOTO
  const [profileImage, setProfileImage] = useState(null);

  // SEARCH STATES
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);

  // QR STATES
  const [permission, requestPermission] = useCameraPermissions();
  const [scanLocked, setScanLocked] = useState(false);
  const [scannedRecord, setScannedRecord] = useState(null);
  const [scannedData, setScannedData] = useState('');

  // FEEDBACK STATES
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  // PROFILE SETTINGS STATES
  const [savedMemorials, setSavedMemorials] = useState([]);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // BACKEND STATES
  const [records, setRecords] = useState([]);
  const [userId, setUserId] = useState(null);

  // LOAD FONTS
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  // LOAD PROFILE + SAVED MEMORIALS AFTER LOGIN
  // LOAD PROFILE + SAVED MEMORIALS AFTER LOGIN
  const loadProfile = async (uid) => {
    const { data, error } = await supabase
      .from('user_management')
      .select('*')
      .eq('id', uid)
      .single();

    if (error || !data) {
      await supabase.auth.signOut();
      Alert.alert('Account Error', 'We could not load your account.');
      return false;
    }

    if (data.status !== 'active') {
      await supabase.auth.signOut();
      Alert.alert(
        'Account Not Active',
        data.status === 'pending'
          ? 'Your account is still waiting for admin approval.'
          : 'Your account is not active. Please contact the administrator.'
      );
      return false;
    }

    setUserId(uid);
    setFullName(data.full_name || '');
    setMobileNumber(data.mobile_number || '');
    setProfileImage(data.avatar_url || null);
    setEmail(data.email || '');

    supabase
      .from('user_management')
      .update({ last_active: new Date().toISOString() })
      .eq('id', uid)
      .then(() => {});

    const { data: saved } = await supabase
      .from('saved_memorials')
      .select('grave_management(*)')
      .eq('user_id', uid);

    setSavedMemorials(
      (saved || []).filter((s) => s.grave_management).map((s) => mapGrave(s.grave_management))
    );
    return true;
  };

  // RESTORE SESSION ON APP START
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        loadProfile(data.session.user.id).then((ok) => {
          if (ok) setScreen('dashboard');
        });
      }
    });
  }, []);

  // SEARCH (DEBOUNCED)
  useEffect(() => {
    const q = searchQuery.trim().replace(/[,()%*]/g, '');
    if (!q) {
      setRecords([]);
      return;
    }

    const timer = setTimeout(async () => {
      const { data, error } = await supabase
        .from('grave_management')
        .select('*')
        .eq('status', 'occupied')
        .or(`occupant.ilike.%${q}%,plot_no.ilike.%${q}%,section.ilike.${q}`);

      if (error) {
        Alert.alert('Search Error', error.message);
        return;
      }
      setRecords(data.map(mapGrave));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);


    // UPLOAD AVATAR TO SUPABASE STORAGE
  const uploadAvatar = async (base64) => {
    const path = `${userId}/avatar.jpg`;

    const { error } = await supabase.storage
      .from('avatars')
      .upload(path, decode(base64), { contentType: 'image/jpeg', upsert: true });

    if (error) throw error;

    const { data } = supabase.storage.from('avatars').getPublicUrl(path);
    const url = `${data.publicUrl}?t=${Date.now()}`;

    const { data: updated, error: dbError } = await supabase
      .from('user_management')
      .update({ avatar_url: url })
      .eq('id', userId)
      .select('id');

    if (dbError) throw dbError;

    if (!updated || updated.length === 0) {
      throw new Error('Photo uploaded but the link was not saved (blocked by RLS).');
    }

    return url;
  };


  // CHANGE PROFILE PHOTO
  const handleChangePhoto = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Please allow access to your photo library to change your profile photo.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets?.length > 0) {
        const asset = result.assets[0];

        if (!asset.base64) {
          throw new Error('Could not read the selected photo.');
        }

        setProfileImage(asset.uri); // show it immediately

        const url = await uploadAvatar(asset.base64);
        setProfileImage(url); // switch to the saved version
      }
    } catch (error) {
      console.log('Image Picker Error:', error);
      Alert.alert(
        'Photo Error',
        error?.message || 'Unable to update your profile photo. Please try again.'
      );
    }
  };

  // LOGIN
  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Information', 'Please enter your email and password.');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      Alert.alert('Login Failed', error.message);
      return;
    }

    const ok = await loadProfile(data.user.id);
    if (ok) {
      setPassword('');
      setScreen('dashboard');
    }
  };


  // SIGN UP
  const handleSignup = async () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert('Missing Information', 'Please complete all fields.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Error', 'Passwords do not match.');
      return;
    }

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: Linking.createURL('email-verified'),
      },
    });

    if (error) {
      Alert.alert('Sign Up Failed', error.message);
      return;
    }

    // No access until an admin approves the account
    await supabase.auth.signOut();
    setPassword('');
    setConfirmPassword('');
    Alert.alert(
      'Account Created',
      'Your account is waiting for admin approval. You can log in once it is approved.'
    );
    setScreen('login');
  };


  // LOG OUT
    // LOG OUT
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserId(null);
    setFullName('');
    setEmail('');
    setMobileNumber('');
    setProfileImage(null);
    setPassword('');
    setSavedMemorials([]);
    setScreen('welcome');
  };


  // SEARCH RESULTS (loaded from Supabase)
  const filteredRecords = records;


  // OPEN QR SCANNER
  const openScanner = () => {
    setScanLocked(false);
    setScannedRecord(null);
    setScannedData('');
    setScreen('qrScanner');
  };


  // QR SCAN HANDLER
    // QR SCAN HANDLER
  const handleBarcodeScanned = async ({ data }) => {
    if (scanLocked) return;

    setScanLocked(true);
    const raw = String(data).trim();
    setScannedData(raw);

    try {
      const qrId = raw.replace(/^grave:\/\/qr\//i, '');

      const { data: qr, error: qrError } = await supabase
        .from('qr_management')
        .select('*')
        .eq('qr_id', qrId)
        .maybeSingle();

      if (qrError) console.log('QR lookup error:', qrError.message);

      if (!qr || qr.status !== 'active') {
        setScannedRecord(null);
        setScreen('qrInvalid');
        return;
      }

      // linked_plot stores the grave's id, not its plot number
      const { data: grave, error: graveError } = await supabase
        .from('grave_management')
        .select('*')
        .eq('id', qr.linked_plot)
        .maybeSingle();

      if (graveError) console.log('Grave lookup error:', graveError.message);

      if (!grave || !grave.occupant) {
        setScannedRecord(null);
        setScreen('qrInvalid');
        return;
      }

      setScannedRecord(mapGrave(grave));
      setScreen('qrValid');
    } catch (e) {
      console.log('Scan error:', e.message);
      setScannedRecord(null);
      setScreen('qrInvalid');
    }
  };


  // FEEDBACK
  const openFeedback = () => {
    setRating(0);
    setFeedbackText('');
    setFeedbackSent(false);
    setScreen('feedback');
  };


  // SAVE MEMORIAL
  const handleSaveMemorial = async (record) => {
    if (savedMemorials.some((item) => item.id === record.id)) {
      Alert.alert('Already Saved', 'This memorial is already saved.');
      return;
    }

    const { error } = await supabase
      .from('saved_memorials')
      .insert({ user_id: userId, grave_id: record.dbId });

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    setSavedMemorials((previous) => [...previous, record]);
    Alert.alert('Saved', 'Memorial added to your saved list.');
  };


    // IS A MEMORIAL ALREADY SAVED?
  const isSaved = (record) =>
    savedMemorials.some((item) => item.id === record.id);


  // REMOVE SAVED MEMORIAL
  const handleRemoveMemorial = async (record) => {
    const { data, error } = await supabase
      .from('saved_memorials')
      .delete()
      .eq('user_id', userId)
      .eq('grave_id', record.dbId)
      .select('grave_id');

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    if (!data || data.length === 0) {
      Alert.alert('Not removed', 'The server blocked this change. Check the RLS policies.');
      return;
    }

    setSavedMemorials((previous) =>
      previous.filter((item) => item.id !== record.id)
    );
  };


  // CONFIRM BEFORE REMOVING
  const confirmRemoveMemorial = (record) => {
    Alert.alert(
      'Remove Memorial',
      `Remove ${record.name} from your saved memorials?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => handleRemoveMemorial(record),
        },
      ]
    );
  };


  // UPDATE PROFILE
  const handleUpdateProfile = async () => {
  if (!fullName.trim()) {
    Alert.alert('Missing Information', 'Please enter your full name.');
    return;
  }

  const digits = mobileNumber.replace(/\D/g, ''); // strip dashes and spaces

  if (digits && digits.length !== 11) {
    Alert.alert('Invalid Number', 'Enter an 11-digit mobile number (09XXXXXXXXX).');
    return;
  }

  const { data, error } = await supabase
      .from('user_management')
      .update({ full_name: fullName.trim(), mobile_number: digits || null })
      .eq('id', userId)
      .select('id');

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    if (!data || data.length === 0) {
      Alert.alert('Not saved', 'The server blocked this update. Check the RLS policies.');
      return;
    }

    setMobileNumber(digits);
    Alert.alert('Changes Saved', 'Your profile has been updated.');
    setScreen('settings');
  };


  // CHANGE PASSWORD
  const handleChangePassword = async () => {
    if (!newPassword.trim() || !confirmNewPassword.trim()) {
      Alert.alert('Missing Information', 'Please complete both fields.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      Alert.alert('Password Error', 'Passwords do not match.');
      return;
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    setNewPassword('');
    setConfirmNewPassword('');
    Alert.alert('Changes Saved', 'Your password has been updated.');
    setScreen('settings');
  };


  // SEND FEEDBACK
  const handleSendFeedback = async () => {
    if (rating === 0) {
      Alert.alert('Rating Needed', 'Please tap a star to rate GRAVE.');
      return;
    }

    const { error } = await supabase.from('feedback_management').insert({
      name: fullName,
      email,
      message: feedbackText.trim() || null,
      rating,
      created_at: new Date().toISOString(),
    });

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    setFeedbackSent(true);

    setTimeout(() => {
      setFeedbackSent(false);
      setRating(0);
      setFeedbackText('');
      openScanner();
    }, 2000);
  };


  // BOTTOM NAVIGATION
  const handleNavigation = (destination) => {
    if (destination === 'home') {
      setScreen('dashboard');
    } else if (destination === 'search') {
      setSearchQuery('');
      setScreen('searchRecords');
    } else if (destination === 'map') {
      Alert.alert(
        'Virtual Map',
        'The cemetery map will be implemented next.'
      );
    } else if (destination === 'qr') {
      openScanner();
    } else if (destination === 'profile') {
      setScreen('settings');
    }
  };


  // SCREEN 1: WELCOME
  if (screen === 'welcome') {
    return (
      <Background>
        <View style={styles.welcomeContainer}>
          <Image
            source={graveLogo}
            style={styles.mainLogo}
            resizeMode="contain"
          />

          <View style={styles.welcomeActions}>
            <MainButton
              title="Log In"
              color="green"
              onPress={() => setScreen('login')}
            />

            <View style={styles.orContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>Or</Text>
              <View style={styles.line} />
            </View>

            <MainButton
              title="Sign Up"
              onPress={() => setScreen('signup')}
            />
          </View>
        </View>
      </Background>
    );
  }


  // SCREEN 2: LOGIN
  if (screen === 'login') {
    return (
      <Background>
        <KeyboardAvoidingView
          style={styles.screenContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Image
            source={graveLogo}
            style={styles.smallLogo}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen('welcome')}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <ScrollView
            contentContainerStyle={styles.cardScroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formCard}>
              <Text style={styles.cardTitle}>Welcome back</Text>

              <Text style={styles.cardSubtitle}>
                Find a loved one's resting place
              </Text>

              <View style={styles.formFields}>
                <FormInput
                  label="Email"
                  placeholder="example@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />

                <FormInput
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                <MainButton
                  title="Log In"
                  onPress={handleLogin}
                />
              </View>

              <View style={styles.linkContainer}>
                <Text style={styles.linkText}>No account? </Text>

                <TouchableOpacity
                  onPress={() => setScreen('signup')}
                >
                  <Text style={styles.link}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Background>
    );
  }


  // SCREEN 3: SIGN UP
  if (screen === 'signup') {
    return (
      <Background>
        <KeyboardAvoidingView
          style={styles.screenContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Image
            source={graveLogo}
            style={styles.smallLogo}
            resizeMode="contain"
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen('welcome')}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <ScrollView
            contentContainerStyle={styles.cardScroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formCard}>
              <Text style={styles.cardTitle}>Create account</Text>

              <Text style={styles.cardSubtitle}>
                Search records and view memorials
              </Text>

              <View style={styles.signupFields}>
                <FormInput
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChangeText={setFullName}
                />

                <FormInput
                  label="Email"
                  placeholder="example@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />

                <FormInput
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                <FormInput
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                />

                <MainButton
                  title="Sign Up"
                  onPress={handleSignup}
                />
              </View>

              <View style={styles.linkContainer}>
                <Text style={styles.linkText}>
                  Already have an account?{' '}
                </Text>

                <TouchableOpacity
                  onPress={() => setScreen('login')}
                >
                  <Text style={styles.link}>Log In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Background>
    );
  }


  // SCREEN 4: SEARCH RECORDS
  if (screen === 'searchRecords') {
    return (
      <Background>
        <View style={styles.searchScreen}>
          <ScrollView
            style={styles.searchScroll}
            contentContainerStyle={styles.searchContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.searchHeader}>
              <Text style={styles.searchTitle}>
                SEARCH RECORDS
              </Text>
            </View>

            <View style={styles.searchBar}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search by name, plot number/ID"
                placeholderTextColor="#777777"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCapitalize="none"
                returnKeyType="search"
              />

              <Text style={styles.searchIcon}>⌕</Text>
            </View>

            {searchQuery.trim().length > 0 &&
              filteredRecords.length > 0 && (
                <View style={styles.resultsCard}>
                  <Text style={styles.resultsCount}>
                    {filteredRecords.length} records found
                  </Text>

                  {filteredRecords.map((record) => (
                    <RecordItem
                      key={record.id}
                      record={record}
                      onPress={() => setSelectedRecord(record)}
                    />
                  ))}
                </View>
              )}

            {searchQuery.trim().length > 0 &&
              filteredRecords.length === 0 && (
                <View style={styles.noRecordsCard}>
                  <Text style={styles.noRecordsTitle}>
                    No Records Found
                  </Text>

                  <Text style={styles.noRecordsText}>
                    Check the spelling. Try the surname only,
                    section, or search by plot number.
                  </Text>

                  <View style={styles.noRecordsDivider} />

                  <TouchableOpacity
                    style={styles.scanButton}
                    onPress={openScanner}
                  >
                    <Text style={styles.scanButtonText}>
                      Scan a QR code
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
          </ScrollView>

          <BottomNavigation
            active="search"
            onNavigate={handleNavigation}
          />
        </View>

        {/* RECORD DETAILS MODAL */}
        <Modal
          visible={selectedRecord !== null}
          transparent
          animationType="slide"
          onRequestClose={() => setSelectedRecord(null)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackdrop}
              activeOpacity={1}
              onPress={() => setSelectedRecord(null)}
            />

            {selectedRecord && (
              <View style={styles.detailsSheet}>
                <View style={styles.detailsHeader}>
                  {/* DECEASED PERSON'S AVATAR */}
                  <View style={styles.profileCircle}>
                    <Text style={styles.profileIconText}>♙</Text>
                  </View>

                  <View style={styles.detailsNameContainer}>
                    <Text style={styles.detailsName}>
                      {selectedRecord.name}
                    </Text>

                    <Text style={styles.detailsDate}>
                      {selectedRecord.birthDate} - {selectedRecord.deathDate}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailsFields}>
                  <View style={styles.detailGroup}>
                    <Text style={styles.detailLabel}>Section</Text>
                    <View style={styles.detailValueBox}>
                      <Text style={styles.detailValue}>
                        {selectedRecord.section}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.detailGroup}>
                    <Text style={styles.detailLabel}>Plot No. / ID</Text>
                    <View style={styles.detailValueBox}>
                      <Text style={styles.detailValue}>
                        {selectedRecord.plot}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.detailGroup}>
                    <Text style={styles.detailLabel}>Status</Text>
                    <View style={styles.detailValueBox}>
                      <Text style={styles.detailValue}>
                        {selectedRecord.status}
                      </Text>
                    </View>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.saveMemorialButton}
                  onPress={() =>
                    isSaved(selectedRecord)
                      ? confirmRemoveMemorial(selectedRecord)
                      : handleSaveMemorial(selectedRecord)
                  }
                >
                  <Text style={styles.saveMemorialText}>
                    {isSaved(selectedRecord) ? '♥ Saved (tap to remove)' : '♡ Save Memorial'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeDetailsButton}
                  onPress={() => setSelectedRecord(null)}
                >
                  <Text style={styles.closeDetailsText}>Close</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Modal>
      </Background>
    );
  }


  // SCREEN 5: QR SCANNER
  if (screen === 'qrScanner') {
    const cameraReady = permission && permission.granted;

    return (
      <View style={styles.qrScreen}>
        <StatusBar barStyle="light-content" />

        <View style={styles.qrArea}>
          {cameraReady ? (
            <CameraView
              style={StyleSheet.absoluteFill}
              facing="back"
              barcodeScannerSettings={{
                barcodeTypes: ['qr'],
              }}
              onBarcodeScanned={
                scanLocked ? undefined : handleBarcodeScanned
              }
            />
          ) : (
            <ImageBackground
              source={cemeteryPhoto}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
          )}

          <View
            style={styles.qrOverlay}
            pointerEvents="none"
          />

          {cameraReady ? (
            <View
              style={styles.qrContent}
              pointerEvents="none"
            >
              <Text style={styles.qrTitle}>Scan QR code</Text>

              <View style={styles.qrFrame}>
                <View style={[styles.qrCorner, styles.cornerTopLeft]} />
                <View style={[styles.qrCorner, styles.cornerTopRight]} />
                <View style={[styles.qrCorner, styles.cornerBottomLeft]} />
                <View style={[styles.qrCorner, styles.cornerBottomRight]} />
                <View style={styles.qrScanLine} />
              </View>

              <Text style={styles.qrHint}>
                Point your camera at the QR code{'\n'}
                on the grave marker
              </Text>
            </View>
          ) : (
            <View style={styles.qrContent}>
              <View style={styles.permissionCard}>
                <Text style={styles.noRecordsTitle}>
                  Camera Access Needed
                </Text>

                <Text style={styles.noRecordsText}>
                  Allow camera access so GRAVE can scan the QR code
                  on a grave marker.
                </Text>

                <View style={styles.noRecordsDivider} />

                <TouchableOpacity
                  style={styles.scanButton}
                  onPress={requestPermission}
                >
                  <Text style={styles.scanButtonText}>
                    Allow Camera
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <BottomNavigation
          active="qr"
          onNavigate={handleNavigation}
        />
      </View>
    );
  }


  // SCREEN 6: QR VALID
  if (screen === 'qrValid' && scannedRecord) {
    return (
      <QrResultBackground>
        <View style={styles.qrResultScreen}>
          <View style={styles.qrResultCenter}>
            <View style={styles.qrCard}>
              <View style={styles.qrAvatar}>
                <Text style={styles.qrAvatarIcon}>♙</Text>
              </View>

              <Text style={styles.qrName}>
                {scannedRecord.name}
              </Text>

              <Text style={styles.qrYears}>
                {scannedRecord.birthDate} - {scannedRecord.deathDate}
              </Text>

              <View style={styles.qrDetailsBox}>
                <QrDetailRow label="Born" value={scannedRecord.born} />
                <QrDetailRow label="Passed" value={scannedRecord.passed} />
                <QrDetailRow label="Date of burial" value={scannedRecord.burial} />
                <QrDetailRow label="Location" value={scannedRecord.location} />
                <QrDetailRow label="Contract end" value={scannedRecord.contractEnd} />

                <View style={styles.qrExpiryBadge}>
                  <Text style={styles.qrExpiryText}>
                    {scannedRecord.expiryNote}
                  </Text>
                </View>
              </View>

              <Text style={styles.qrEpitaph}>
                “{scannedRecord.epitaph}”
              </Text>

              <TouchableOpacity
                style={styles.viewMapButton}
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert(
                    'Virtual Map',
                    'The cemetery map will be implemented next.'
                  )
                }
              >
                <Text style={styles.viewMapText}>
                  ◈ View on Map
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveMemorialButton}
                onPress={() =>
                  isSaved(scannedRecord)
                    ? confirmRemoveMemorial(scannedRecord)
                    : handleSaveMemorial(scannedRecord)
                }
              >
                <Text style={styles.saveMemorialText}>
                  {isSaved(scannedRecord) ? '♥ Saved (tap to remove)' : '♡ Save Memorial'}
                </Text>
              </TouchableOpacity>

              <Text style={styles.qrLikingText}>
                Liking the app so far?
              </Text>

              <TouchableOpacity
                style={styles.sendFeedbackPill}
                activeOpacity={0.8}
                onPress={openFeedback}
              >
                <Text style={styles.sendFeedbackPillText}>
                  Send feedback
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <BottomNavigation
            active="qr"
            onNavigate={handleNavigation}
          />
        </View>
      </QrResultBackground>
    );
  }


  // SCREEN 7: QR INVALID
  if (screen === 'qrInvalid') {
    return (
      <QrResultBackground>
        <View style={styles.qrResultScreen}>
          <View style={styles.qrResultCenter}>
            <View style={styles.qrInvalidCard}>
              <Text style={styles.qrInvalidTitle}>
                QR code not recognized
              </Text>

              <Text style={styles.qrInvalidText}>
                This code is not linked to a GRAVE record.
              </Text>

              {scannedData.length > 0 && (
                <Text
                  style={styles.qrScannedText}
                  numberOfLines={2}
                >
                  Scanned: {scannedData}
                </Text>
              )}

              <TouchableOpacity
                style={styles.scanAgainButton}
                activeOpacity={0.8}
                onPress={openScanner}
              >
                <Text style={styles.scanAgainText}>
                  Scan again
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <BottomNavigation
            active="qr"
            onNavigate={handleNavigation}
          />
        </View>
      </QrResultBackground>
    );
  }


  // SCREEN 8: FEEDBACK
  if (screen === 'feedback') {
    return (
      <ImageBackground
        source={graveBackground}
        style={styles.feedbackScreen}
        resizeMode="cover"
      >
        <StatusBar barStyle="light-content" />

        <KeyboardAvoidingView
          style={styles.feedbackContent}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.feedbackScroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {feedbackSent && (
              <View style={styles.feedbackBanner}>
                <Text style={styles.feedbackBannerText}>
                  Feedback Submitted
                </Text>
              </View>
            )}

            <View style={styles.feedbackTitleRow}>
              <Text style={styles.feedbackTitle}>FEEDBACK</Text>
            </View>

            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackHeading}>
                Help us improve GRAVE
              </Text>

              <Text style={styles.feedbackSubheading}>
                Rate your experience{'\n'}
                and tell us what we can do
              </Text>

              <View style={styles.starRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => setRating(star)}
                    activeOpacity={0.7}
                    disabled={feedbackSent}
                  >
                    <Text style={styles.star}>
                      {star <= rating ? '★' : '☆'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.starHint}>
                Tap a star to rate GRAVE
              </Text>

              <Text style={styles.feedbackLabel}>
                Anything to add? (optional)
              </Text>

              <TextInput
                style={styles.feedbackInput}
                placeholder="Tell us about your experience"
                placeholderTextColor="#999999"
                value={feedbackText}
                onChangeText={setFeedbackText}
                multiline
                textAlignVertical="top"
                editable={!feedbackSent}
              />

              <TouchableOpacity
                style={styles.feedbackSendButton}
                activeOpacity={0.8}
                onPress={handleSendFeedback}
                disabled={feedbackSent}
              >
                <Text style={styles.buttonText}>
                  Send Feedback
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={openScanner}
                disabled={feedbackSent}
              >
                <Text style={styles.feedbackCancel}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <BottomNavigation
          active="qr"
          onNavigate={handleNavigation}
        />
      </ImageBackground>
    );
  }


  // SCREEN 9: PROFILE SETTINGS
  if (screen === 'settings') {
    return (
      <Background>
        <View style={styles.settingsScreen}>
          <ScrollView
            contentContainerStyle={styles.settingsContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.settingsTitle}>PROFILE</Text>

            <View style={styles.settingsFormCard}>
              <View style={styles.profileHeader}>
                {/* DISPLAY SELECTED PROFILE PHOTO */}
                <View style={styles.settingsAvatar}>
                  {profileImage ? (
                    <Image
                      source={{ uri: profileImage }}
                      style={styles.profileImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <Text style={styles.settingsAvatarIcon}>
                      ♙
                    </Text>
                  )}
                </View>

                <Text style={styles.settingsName}>
                  {fullName || 'Guest User'}
                </Text>

                <Text style={styles.settingsEmail}>
                  {email || 'No email added'}
                </Text>
              </View>

              <Text style={styles.settingsSectionLabel}>
                ACCOUNT
              </Text>

              <TouchableOpacity
                style={styles.settingsRow}
                onPress={() => setScreen('editProfile')}
              >
                <Text style={styles.settingsRowIcon}>♙</Text>
                <Text style={styles.settingsRowText}>
                  Edit Account
                </Text>
                <Text style={styles.settingsArrow}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.settingsRow}
                onPress={() => setScreen('changePassword')}
              >
                <Text style={styles.settingsRowIcon}>♧</Text>
                <Text style={styles.settingsRowText}>
                  Change Password
                </Text>
                <Text style={styles.settingsArrow}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.settingsRow}
                onPress={() => setScreen('savedMemorials')}
              >
                <Text style={styles.settingsRowIcon}>▣</Text>
                <Text style={styles.settingsRowText}>
                  Saved Memorials
                </Text>
                <Text style={styles.settingsArrow}>›</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() =>
                Alert.alert(
                  'Log Out',
                  'Are you sure you want to log out of GRAVE?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Log Out',
                      style: 'destructive',
                      onPress: handleLogout,
                    },
                  ]
                )
              }
            >
              <Text style={styles.logoutButtonText}>Log Out</Text>
            </TouchableOpacity>
          </ScrollView>

          <BottomNavigation
            active="profile"
            onNavigate={handleNavigation}
          />
        </View>
      </Background>
    );
  }


  // SCREEN 10: EDIT ACCOUNT
  if (screen === 'editProfile') {
    return (
      <Background>
        <View style={styles.settingsScreen}>
          <ScrollView
            contentContainerStyle={styles.settingsFormContent}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.settingsTitle}>EDIT PROFILE</Text>

            <TouchableOpacity
              style={styles.settingsBack}
              onPress={() => setScreen('settings')}
            >
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            <View style={styles.settingsFormCard}>
              {/* CLICKABLE PROFILE PHOTO */}
              <TouchableOpacity
                style={styles.settingsAvatar}
                activeOpacity={0.7}
                onPress={handleChangePhoto}
              >
                {profileImage ? (
                  <Image
                    source={{ uri: profileImage }}
                    style={styles.profileImage}
                    resizeMode="cover"
                  />
                ) : (
                  <Text style={styles.settingsAvatarIcon}>
                    ♙
                  </Text>
                )}
              </TouchableOpacity>

              {/* CHANGE PHOTO BUTTON */}
              <TouchableOpacity
                onPress={handleChangePhoto}
                activeOpacity={0.7}
                style={styles.changePhotoTouchable}
              >
                <Text style={styles.changePhotoText}>
                  Change photo
                </Text>
              </TouchableOpacity>

              <FormInput
                label="Full Name"
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={setFullName}
              />

              <FormInput
                label="Email"
                placeholder="example@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                editable={false}
              />

              <FormInput
                label="Mobile Number"
                placeholder="09XX-XXX-XXXX"
                value={mobileNumber}
                onChangeText={setMobileNumber}
                keyboardType="phone-pad"
              />

              <MainButton
                title="Save Changes"
                color="green"
                onPress={handleUpdateProfile}
              />
            </View>
          </ScrollView>

          <BottomNavigation
            active="profile"
            onNavigate={handleNavigation}
          />
        </View>
      </Background>
    );
  }


  // SCREEN 11: CHANGE PASSWORD
  if (screen === 'changePassword') {
    return (
      <Background>
        <View style={styles.settingsScreen}>
          <ScrollView
            contentContainerStyle={styles.settingsFormContent}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.settingsTitle}>
              CHANGE PASSWORD
            </Text>

            <TouchableOpacity
              style={styles.settingsBack}
              onPress={() => setScreen('settings')}
            >
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            <View style={styles.settingsFormCard}>
              <FormInput
                label="New Password"
                placeholder="Enter new password"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
              />

              <FormInput
                label="Confirm Password"
                placeholder="Confirm new password"
                value={confirmNewPassword}
                onChangeText={setConfirmNewPassword}
                secureTextEntry
              />

              <MainButton
                title="Save Changes"
                color="green"
                onPress={handleChangePassword}
              />
            </View>
          </ScrollView>

          <BottomNavigation
            active="profile"
            onNavigate={handleNavigation}
          />
        </View>
      </Background>
    );
  }


  // SCREEN 12: SAVED MEMORIALS
  if (screen === 'savedMemorials') {
    return (
      <Background>
        <View style={styles.searchScreen}>
          <ScrollView
            contentContainerStyle={styles.searchContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.searchTitle}>SAVED MEMORIALS</Text>

            <TouchableOpacity
              style={styles.savedBack}
              onPress={() => setScreen('settings')}
            >
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            {savedMemorials.length > 0 ? (
              <View style={styles.resultsCard}>
                {savedMemorials.map((record) => (
                  <View key={record.id}>
                    <RecordItem
                      record={record}
                      onPress={() => {
                        setSelectedRecord(record);
                        setScreen('searchRecords');
                      }}
                    />

                    <TouchableOpacity
                      onPress={() => confirmRemoveMemorial(record)}
                      activeOpacity={0.7}
                      style={{
                        alignSelf: 'flex-end',
                        paddingVertical: 6,
                        paddingHorizontal: 14,
                        marginBottom: 10,
                      }}
                    >
                      <Text style={{ color: '#c62828', fontWeight: '600' }}>
                        ♥ Remove
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.noRecordsCard}>
                <Text style={styles.noRecordsTitle}>
                  No Saved Memorials
                </Text>

                <Text style={styles.noRecordsText}>
                  Memorials you save will appear here for easy access.
                </Text>
              </View>
            )}
          </ScrollView>

          <BottomNavigation
            active="profile"
            onNavigate={handleNavigation}
          />
        </View>
      </Background>
    );
  }


  // SCREEN 13: DASHBOARD
  return (
    <Background>
      <ScrollView
        contentContainerStyle={styles.dashboardContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dashboardHeader}>
          <Text style={styles.dashboardTitle}>HOME</Text>

          <TouchableOpacity
            onPress={() => setScreen('welcome')}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>About GRAVE</Text>

          <Text style={styles.aboutDescription}>
            GRAVE is a mobile application that helps users
            find the resting place of the deceased with the
            use of an interactive map. A QR code technology
            is also integrated that allows users to view the
            details of the deceased.
          </Text>

          <Image
            source={cemeteryPhoto}
            style={styles.cemeteryPhoto}
            resizeMode="cover"
          />

          <Text style={styles.howTitle}>How It Works</Text>

          <Text style={styles.howText}>
            1. Search by name, plot number or ID.
            {'\n'}
            2. Navigate with the virtual map to the plot.
            {'\n'}
            3. Scan the QR code on the grave marker to view the details.
          </Text>

          <Text style={styles.rememberText}>
            Find. Remember. Honor.
          </Text>
        </View>

        <View style={styles.menuGrid}>
          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => setScreen('settings')}
          >
            <Text style={styles.menuIcon}>♙</Text>
            <View>
              <Text style={styles.menuTitle}>Profile</Text>
              <Text style={styles.menuSubtitle}>Account Settings</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={openScanner}
          >
            <Text style={styles.menuIcon}>▦</Text>
            <View>
              <Text style={styles.menuTitle}>QR Code</Text>
              <Text style={styles.menuSubtitle}>
                Scan or view details of the deceased
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={() =>
              Alert.alert(
                'Virtual Map',
                'Cemetery map will be implemented next.'
              )
            }
          >
            <Text style={styles.menuIcon}>◈</Text>
            <View>
              <Text style={styles.menuTitle}>Virtual Map</Text>
              <Text style={styles.menuSubtitle}>Cemetery Layout</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={() => {
              setSearchQuery('');
              setScreen('searchRecords');
            }}
          >
            <Text style={styles.menuIcon}>⌕</Text>
            <View>
              <Text style={styles.menuTitle}>Search Records</Text>
              <Text style={styles.menuSubtitle}>
                Name, plot number or ID
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.dashboardQuestion}>
          What do you want to do today?
        </Text>

        <Image
          source={graveLogo}
          style={styles.dashboardLogo}
          resizeMode="contain"
        />
      </ScrollView>
    </Background>
  );
}