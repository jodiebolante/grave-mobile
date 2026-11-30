// IMPORTS
import React, { useState, useEffect, useRef } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles/AppStyles';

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
  Animated,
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


// SAMPLE RECORDS
const sampleRecords = [
  {
    id: '1',
    name: 'Rosa Cruz Reyes',
    birthDate: '1955',
    deathDate: '2021',
    section: 'A',
    plot: 'A-107',
    status: 'Occupied',
    born: 'May 2, 1955',
    passed: 'March 9, 2021',
    burial: 'March 14, 2021',
    location: 'Section A | Row 5',
    contractEnd: 'Mar 14, 2031',
    expiryNote: '4 years before expiry',
    epitaph: 'A mother’s love never fades.',
  },
  {
    id: '2',
    name: 'Juan Dela Cruz',
    birthDate: '1948',
    deathDate: '2025',
    section: 'B',
    plot: 'B-024',
    status: 'Occupied',
    born: 'March 4, 1948',
    passed: 'June 12, 2025',
    burial: 'June 18, 2025',
    location: 'Section B | Row 3',
    contractEnd: 'Jan 11, 2027',
    expiryNote: '2 months before expiry',
    epitaph: 'A loving father and a grandfather. Forever in our hearts.',
  },
  {
    id: '3',
    name: 'Mario Cruz',
    birthDate: '1939',
    deathDate: '2008',
    section: 'C',
    plot: 'C-012',
    status: 'Occupied',
    born: 'August 21, 1939',
    passed: 'October 3, 2008',
    burial: 'October 7, 2008',
    location: 'Section C | Row 1',
    contractEnd: 'Oct 7, 2028',
    expiryNote: '2 years before expiry',
    epitaph: 'Gone from our sight, never from our hearts.',
  },
];


// REUSABLE INPUT
const FormInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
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
    />
  </View>
);


// REUSABLE BUTTON
const MainButton = ({ title, onPress, color = 'navy', fullWidth = false }) => (
  <TouchableOpacity
    style={[
      styles.mainButton,
      color === 'green' ? styles.greenButton : styles.navyButton,
      fullWidth && styles.fullWidthButton,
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
    { key: 'home', icon: 'home-outline', activeIcon: 'home', label: 'Home' },
    { key: 'map', icon: 'map-outline', activeIcon: 'map', label: 'Map' },
    { key: 'qr', icon: 'qr-code-outline', activeIcon: 'qr-code', label: 'QR' },
    { key: 'search', icon: 'search-outline', activeIcon: 'search', label: 'Search' },
    { key: 'profile', icon: 'person-outline', activeIcon: 'person', label: 'Profile' },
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
            <Ionicons
              name={active === item.key ? item.activeIcon : item.icon}
              size={24}
              style={[
                styles.navIcon,
                active === item.key && styles.activeNavIconText,
              ]}
            />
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


// ICON + LABEL (USED INSIDE BUTTONS)
const IconLabel = ({ icon, color, textStyle, children }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
    <Ionicons
      name={icon}
      size={16}
      color={color}
      style={{ marginRight: 6 }}
    />
    <Text style={textStyle}>{children}</Text>
  </View>
);


// SETTINGS HEADER (BLUE TOP BAR)
const SettingsHeader = ({ title }) => (
  <View style={styles.settingsHeader}>
    <Text style={styles.settingsTitle}>{title}</Text>
  </View>
);


// "CHANGES SAVED" BANNER
const SavedBanner = () => (
  <View style={styles.savedBanner} pointerEvents="none">
    <Text style={styles.savedBannerText}>Changes Saved</Text>
  </View>
);


// MAIN APP
function AppContent({ onScreenChange }) {
  const [screen, setScreen] = useState('welcome');

  // ACCOUNT STATES
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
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
  const [mobileNumber, setMobileNumber] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSavedBanner, setShowSavedBanner] = useState(false);

  // LOAD FONTS
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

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
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setProfileImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Image Picker Error:', error);
      Alert.alert(
        'Image Picker Error',
        'Unable to open your photo library. Please try again.'
      );
    }
  };

    // TELL THE WRAPPER WHENEVER THE SCREEN CHANGES
  useEffect(() => {
    onScreenChange(screen);
  }, [screen]);

  if (!fontsLoaded) {
    return null;
  }


  // LOGIN
  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter your email and password.'
      );
      return;
    }

    setScreen('dashboard');
  };


  // SIGN UP
  const handleSignup = () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert(
        'Missing Information',
        'Please complete all fields.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Password Error',
        'Passwords do not match.'
      );
      return;
    }

    setScreen('dashboard');
  };


  // SEARCH FILTER
  const filteredRecords = sampleRecords.filter((record) => {
    const search = searchQuery.trim().toLowerCase();

    return (
      record.name.toLowerCase().includes(search) ||
      record.plot.toLowerCase().includes(search) ||
      record.section.toLowerCase() === search ||
      record.id.toLowerCase().includes(search)
    );
  });


  // OPEN QR SCANNER
  const openScanner = () => {
    setScanLocked(false);
    setScannedRecord(null);
    setScannedData('');
    setScreen('qrScanner');
  };


  // QR SCAN HANDLER
  const handleBarcodeScanned = ({ data }) => {
    if (scanLocked) return;

    setScanLocked(true);
    setScannedData(String(data));

    const clean = (text) =>
      String(text)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');

    const code = clean(data).replace(/^grave/, '');

    const match = sampleRecords.find(
      (record) =>
        code === record.id ||
        code.includes(clean(record.plot)) ||
        code.includes(clean(record.name))
    );

    if (match) {
      setScannedRecord(match);
      setScreen('qrValid');
    } else {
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
  const handleSaveMemorial = (record) => {
    const alreadySaved = savedMemorials.some(
      (item) => item.id === record.id
    );

    if (alreadySaved) {
      Alert.alert(
        'Already Saved',
        'This memorial is already saved.'
      );
      return;
    }

    setSavedMemorials((previous) => [...previous, record]);

    Alert.alert(
      'Saved',
      'Memorial added to your saved list.'
    );
  };


  // SHOW THE "CHANGES SAVED" BANNER, THEN RETURN TO PROFILE
  const showSavedAndGoBack = () => {
    setShowSavedBanner(true);

    setTimeout(() => {
      setShowSavedBanner(false);
      setScreen((current) =>
        current === 'editProfile' || current === 'changePassword'
          ? 'settings'
          : current
      );
    }, 1800);
  };


  // UPDATE PROFILE
  const handleUpdateProfile = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert(
        'Missing Information',
        'Please complete all fields.'
      );
      return;
    }

    showSavedAndGoBack();
  };


  // CHANGE PASSWORD
  const handleChangePassword = () => {
    if (!newPassword.trim() || !confirmNewPassword.trim()) {
      Alert.alert(
        'Missing Information',
        'Please complete both fields.'
      );
      return;
    }

    if (newPassword !== confirmNewPassword) {
      Alert.alert(
        'Password Error',
        'Passwords do not match.'
      );
      return;
    }

    setPassword(newPassword);
    setNewPassword('');
    setConfirmNewPassword('');

    showSavedAndGoBack();
  };


  // SEND FEEDBACK
  const handleSendFeedback = () => {
    if (rating === 0) {
      Alert.alert(
        'Rating Needed',
        'Please tap a star to rate GRAVE.'
      );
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
         <Text style={styles.welcomeText}>
            Find. Remember. Honor.
          </Text>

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
                I SEARCH RECORDS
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

              <Ionicons name="search-outline" size={22} style={styles.searchIcon} />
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
                    <Ionicons name="person" size={28} color="#333333" />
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
                  onPress={() => handleSaveMemorial(selectedRecord)}
                >
                  <IconLabel icon="heart-outline" color="#104C36" textStyle={styles.saveMemorialText}>Save Memorial</IconLabel>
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
                <Ionicons name="person" size={28} style={styles.qrAvatarIcon} />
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
                <IconLabel icon="location-outline" color="#FFFFFF" textStyle={styles.viewMapText}>View on Map</IconLabel>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveMemorialButton}
                onPress={() => handleSaveMemorial(scannedRecord)}
              >
                <IconLabel icon="heart-outline" color="#104C36" textStyle={styles.saveMemorialText}>Save Memorial</IconLabel>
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
                    <Ionicons
                      name={star <= rating ? 'star' : 'star-outline'}
                      size={40}
                      style={styles.star}
                    />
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
      <View style={styles.settingsScreen}>
        <StatusBar barStyle="light-content" />

        <SettingsHeader title="I PROFILE" />

        {/* PROFILE PHOTO (OVERLAPS THE BLUE HEADER) */}
        <View style={styles.settingsAvatarWrap}>
          <View style={styles.settingsAvatar}>
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.profileImage}
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="person" size={42} style={styles.settingsAvatarIcon} />
            )}
          </View>
        </View>

        <View style={styles.settingsBody}>
          <View>
            <View style={styles.profileInfo}>
              <Text style={styles.settingsName}>
                {fullName || 'Guest User'}
              </Text>

              <Text style={styles.settingsEmail}>
                {email || 'No email added'}
              </Text>
            </View>

            <Text style={styles.settingsSectionLabel}>ACCOUNT</Text>

            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => setScreen('editProfile')}
            >
              <Ionicons name="person-outline" style={[styles.settingsRowIcon, { fontSize: 18 }]} />
              <Text style={styles.settingsRowText}>Edit Profile</Text>
              <Ionicons name="chevron-forward" style={[styles.settingsArrow, { fontSize: 18 }]} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => setScreen('changePassword')}
            >
              <Ionicons name="lock-closed-outline" style={[styles.settingsRowIcon, { fontSize: 18 }]} />
              <Text style={styles.settingsRowText}>Change Password</Text>
              <Ionicons name="chevron-forward" style={[styles.settingsArrow, { fontSize: 18 }]} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => setScreen('savedMemorials')}
            >
              <Ionicons name="bookmark-outline" style={[styles.settingsRowIcon, { fontSize: 18 }]} />
              <Text style={styles.settingsRowText}>Saved Memorials</Text>
              <Ionicons name="chevron-forward" style={[styles.settingsArrow, { fontSize: 18 }]} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setShowLogoutModal(true)}
          >
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <BottomNavigation
          active="profile"
          onNavigate={handleNavigation}
        />

        {/* LOG OUT CONFIRMATION */}
        <Modal
          visible={showLogoutModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowLogoutModal(false)}
        >
          <View style={styles.logoutOverlay}>
            <View style={styles.logoutCard}>
              <View style={styles.logoutIconCircle}>
                <Ionicons name="log-out-outline" size={22} style={styles.logoutIcon} />
              </View>

              <Text style={styles.logoutTitle}>Log out of GRAVE?</Text>

              <Text style={styles.logoutSubtitle}>
                You'll need to sign in again to access your records.
              </Text>

              <TouchableOpacity
                style={styles.logoutConfirmButton}
                activeOpacity={0.8}
                onPress={() => {
                  setShowLogoutModal(false);
                  setScreen('welcome');
                }}
              >
                <Text style={styles.logoutConfirmText}>Log Out</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutCancelButton}
                activeOpacity={0.8}
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={styles.logoutCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }


  // SCREEN 10: EDIT PROFILE
  if (screen === 'editProfile') {
    return (
      <View style={styles.settingsScreen}>
        <StatusBar barStyle="light-content" />

        <SettingsHeader title="Edit Profile" />

        {showSavedBanner && <SavedBanner />}

        <TouchableOpacity
          style={styles.settingsBackAbsolute}
          onPress={() => setScreen('settings')}
        >
          <Text style={styles.settingsBackTextDark}>← Back</Text>
        </TouchableOpacity>

        {/* CLICKABLE PROFILE PHOTO (OVERLAPS THE BLUE HEADER) */}
        <View style={styles.settingsAvatarWrap}>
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
              <Ionicons name="person" size={42} style={styles.settingsAvatarIcon} />
            )}
          </TouchableOpacity>

          <View style={styles.avatarBadge} pointerEvents="none">
            <Ionicons name="camera" size={12} color="#FFFFFF" />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.editFormContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* CHANGE PHOTO BUTTON */}
          <TouchableOpacity
            onPress={handleChangePhoto}
            activeOpacity={0.7}
            style={styles.changePhotoTouchable}
          >
            <Text style={styles.changePhotoText}>Change photo</Text>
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
            fullWidth
            onPress={handleUpdateProfile}
          />
        </ScrollView>

        <BottomNavigation
          active="profile"
          onNavigate={handleNavigation}
        />
      </View>
    );
  }


  // SCREEN 11: CHANGE PASSWORD
  if (screen === 'changePassword') {
    return (
      <View style={styles.settingsBlueScreen}>
        <StatusBar barStyle="light-content" />

        <SettingsHeader title="Change Password" />

        {showSavedBanner && <SavedBanner />}

        <ScrollView
          contentContainerStyle={styles.changePasswordContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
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
              fullWidth
              onPress={handleChangePassword}
            />
          </View>
        </ScrollView>
      </View>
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
                  <RecordItem
                    key={record.id}
                    record={record}
                    onPress={() => {
                      setSelectedRecord(record);
                      setScreen('searchRecords');
                    }}
                  />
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
          <Text style={styles.dashboardTitle}>I HOME</Text>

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
            <Ionicons name="person-circle-outline" size={26} style={styles.menuIcon} />
            <View>
              <Text style={styles.menuTitle}>Profile</Text>
              <Text style={styles.menuSubtitle}>Account Settings</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={openScanner}
          >
            <Ionicons name="qr-code-outline" size={26} style={styles.menuIcon} />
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
            <Ionicons name="map-outline" size={26} style={styles.menuIcon} />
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
            <Ionicons name="search-outline" size={26} style={styles.menuIcon} />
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
// FADE TRANSITION BETWEEN SCREENS
export default function App() {
  const fade = useRef(new Animated.Value(1)).current;

  const handleScreenChange = () => {
    fade.setValue(0.4);
    Animated.timing(fade, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#10261B' }}>
      <Animated.View style={{ flex: 1, opacity: fade }}>
        <AppContent onScreenChange={handleScreenChange} />
      </Animated.View>
    </View>
  );
}