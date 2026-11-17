import React, { useState } from 'react';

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
    epitaph: 'A mother\u2019s love never fades.',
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
    <Text style={styles.sectionLabel}>
      SECTION {record.section}
    </Text>

    <Text style={styles.recordName}>
      {record.name}
    </Text>

    <Text style={styles.recordDate}>
      {record.birthDate} - {record.deathDate}
    </Text>

    <Text style={styles.recordPlot}>
      Plot No. {record.plot}
    </Text>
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

// QR RESULT BACKGROUND (dimmed cemetery photo behind the result cards)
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

// DETAIL ROW INSIDE THE VALID QR CARD
const QrDetailRow = ({ label, value }) => (
  <View style={styles.qrDetailRow}>
    <Text style={styles.qrDetailLabel}>{label}</Text>
    <Text style={styles.qrDetailValue}>{value}</Text>
  </View>
);

// MAIN APP
export default function App() {
  const [screen, setScreen] = useState('welcome');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // SEARCH RECORDS STATES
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

  // LOAD INTER FONTS
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  // LOGIN VALIDATION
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

  // SIGN UP VALIDATION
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
    setScreen('qrScanner');
  };

  // QR SCAN HANDLER
  // Accepts a plot number ("B-024"), a record ID ("2"),
  // or either one prefixed with "GRAVE:" / "GRAVE-" (e.g. "GRAVE:B-024").
  const handleBarcodeScanned = ({ data }) => {
    if (scanLocked) return;

    setScanLocked(true);
    setScannedData(String(data));

    // Ignore case, spaces, dashes and symbols so "GRAVE:B-024",
    // "b 024", "grave-b024" or a link containing the plot all work.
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

  const handleSendFeedback = () => {
    if (rating === 0) {
      Alert.alert('Rating Needed', 'Please tap a star to rate GRAVE.');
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

  // BOTTOM NAVIGATION ACTIONS
  const handleNavigation = (destination) => {
    if (destination === 'home') {
      setScreen('dashboard');
    } else if (destination === 'search') {
      setScreen('searchRecords');
    } else if (destination === 'map') {
      Alert.alert('Virtual Map', 'The cemetery map will be implemented next.');
    } else if (destination === 'qr') {
      openScanner();
    } else if (destination === 'profile') {
      Alert.alert('Profile', 'The profile screen will be implemented next.');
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

            {/* SEARCH BAR */}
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

            {/* SEARCH RESULTS */}
            {searchQuery.trim().length > 0 && filteredRecords.length > 0 && (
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

            {/* NO RECORDS FOUND */}
            {searchQuery.trim().length > 0 && filteredRecords.length === 0 && (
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

          {/* BOTTOM NAVIGATION */}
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
                  <View style={styles.profileCircle}>
                    <Text style={styles.profileIcon}>♙</Text>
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
                  style={styles.closeDetailsButton}
                  onPress={() => setSelectedRecord(null)}
                >
                  <Text style={styles.closeDetailsText}>
                    Close
                  </Text>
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
              barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
              onBarcodeScanned={scanLocked ? undefined : handleBarcodeScanned}
            />
          ) : (
            <ImageBackground
              source={cemeteryPhoto}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
            />
          )}

          <View style={styles.qrOverlay} pointerEvents="none" />

          {cameraReady ? (
            <View style={styles.qrContent} pointerEvents="none">
              <Text style={styles.qrTitle}>Scan QR code</Text>

              <View style={styles.qrFrame}>
                <View style={[styles.qrCorner, styles.cornerTopLeft]} />
                <View style={[styles.qrCorner, styles.cornerTopRight]} />
                <View style={[styles.qrCorner, styles.cornerBottomLeft]} />
                <View style={[styles.qrCorner, styles.cornerBottomRight]} />
                <View style={styles.qrScanLine} />
              </View>

              <Text style={styles.qrHint}>
                Point your camera at the QR code{'\n'}on the grave marker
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

        <BottomNavigation active="qr" onNavigate={handleNavigation} />
      </View>
    );
  }

  // SCREEN 6: QR VALID
  if (screen === 'qrValid' && scannedRecord) {
    return (
      <QrResultBackground>
        <View style={styles.qrResultScreen}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={openScanner}
          />

          <View style={styles.qrResultCenter} pointerEvents="box-none">
            <View style={styles.qrCard}>
              <View style={styles.qrAvatar}>
                <Text style={styles.qrAvatarIcon}>♙</Text>
              </View>

              <Text style={styles.qrName}>{scannedRecord.name}</Text>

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
                {'\u201C'}{scannedRecord.epitaph}{'\u201D'}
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
                <Text style={styles.viewMapText}>◈  View on Map</Text>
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

          <BottomNavigation active="qr" onNavigate={handleNavigation} />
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
                <Text style={styles.qrScannedText} numberOfLines={2}>
                  Scanned: {scannedData}
                </Text>
              )}

              <TouchableOpacity
                style={styles.scanAgainButton}
                activeOpacity={0.8}
                onPress={openScanner}
              >
                <Text style={styles.scanAgainText}>Scan again</Text>
              </TouchableOpacity>
            </View>
          </View>

          <BottomNavigation active="qr" onNavigate={handleNavigation} />
        </View>
      </QrResultBackground>
    );
  }

  // SCREEN 8: FEEDBACK
  if (screen === 'feedback') {
    return (
      <View style={styles.feedbackScreen}>
        <StatusBar barStyle="light-content" />

        {/* SKY AND HILLS */}
        <View style={styles.hillWhite} />
        <View style={styles.hillGreen} />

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
              <View style={styles.feedbackTitleBar} />
              <Text style={styles.feedbackTitle}>FEEDBACK</Text>
            </View>

            <View style={styles.feedbackCard}>
              <Text style={styles.feedbackHeading}>
                Help us improve GRAVE
              </Text>

              <Text style={styles.feedbackSubheading}>
                Rate your experience{'\n'}and tell us what we can do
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

              <Text style={styles.starHint}>Tap a star to rate GRAVE</Text>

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
                <Text style={styles.buttonText}>Send Feedback</Text>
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

        <BottomNavigation active="qr" onNavigate={handleNavigation} />
      </View>
    );
  }

  // SCREEN 9: DASHBOARD
  return (
    <Background>
      <ScrollView
        contentContainerStyle={styles.dashboardContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dashboardHeader}>
          <Text style={styles.dashboardTitle}>DASHBOARD</Text>

          <TouchableOpacity
            onPress={() => setScreen('welcome')}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
        </View>

        {/* ABOUT GRAVE */}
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

        {/* DASHBOARD MENU */}
        <View style={styles.menuGrid}>
          <TouchableOpacity
            style={styles.menuCard}
            onPress={() =>
              Alert.alert('Profile', 'Profile screen will be implemented next.')
            }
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
              Alert.alert('Virtual Map', 'Cemetery map will be implemented next.')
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

// STYLES
const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  // WELCOME
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: '30%',
    paddingBottom: '24%',
  },

  mainLogo: {
    width: 700,
    height: 400,
  },

  welcomeActions: {
    width: '100%',
    alignItems: 'center',
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 18,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#222222',
  },

  orText: {
    fontFamily: 'Inter_600SemiBold',
    marginHorizontal: 12,
    color: '#111111',
  },

  // BUTTONS
  mainButton: {
    width: '88%',
    height: 49,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 9,
    elevation: 4,
  },

  greenButton: {
    backgroundColor: '#669F43',
  },

  navyButton: {
    backgroundColor: '#1D1948',
    alignSelf: 'center',
  },

  buttonText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  // LOGIN AND SIGNUP
  screenContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: '11%',
  },

  smallLogo: {
    width: 400,
    height: 250,
    alignSelf: 'center',
  },

  backButton: {
    alignSelf: 'flex-end',
    marginTop: 23,
    marginBottom: 15,
  },

  backText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 20,
  },

  cardScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 200,
  },

  formCard: {
    backgroundColor: '#DADADA',
    borderRadius: 16,
    padding: 22,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  cardTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#201D4B',
    fontSize: 17,
    textAlign: 'center',
  },

  cardSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#29264F',
    fontSize: 11,
    textAlign: 'center',
  },

  formFields: {
    marginTop: 34,
  },

  signupFields: {
    marginTop: 25,
  },

  inputGroup: {
    marginBottom: 19,
  },

  label: {
    fontFamily: 'Inter_600SemiBold',
    color: '#201D4B',
    fontSize: 12,
    marginBottom: 6,
  },

  input: {
    fontFamily: 'Inter_400Regular',
    height: 40,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#222222',
    backgroundColor: '#DADADA',
  },

  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  linkText: {
    fontFamily: 'Inter_400Regular',
    color: '#222222',
    fontSize: 11,
  },

  link: {
    fontFamily: 'Inter_600SemiBold',
    color: '#201D4B',
    fontSize: 11,
  },

  // DASHBOARD
  dashboardContainer: {
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 30,
  },

  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  dashboardTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 24,
    letterSpacing: 1,
  },

  aboutCard: {
    marginTop: 25,
    backgroundColor: '#DADADA',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  aboutTitle: {
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    color: '#201D4B',
    fontSize: 24,
    marginBottom: 10,
  },

  aboutDescription: {
    fontFamily: 'Inter_400Regular',
    color: '#252525',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },

  cemeteryPhoto: {
    width: '100%',
    height: 90,
    borderRadius: 9,
    marginBottom: 10,
  },

  howTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: '#222222',
    marginBottom: 4,
  },

  howText: {
    fontFamily: 'Inter_400Regular',
    color: '#222222',
    fontSize: 12,
    lineHeight: 20,
  },

  rememberText: {
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    color: '#222222',
    fontSize: 11,
    fontStyle: 'italic',
    marginTop: 15,
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 22,
  },

  menuCard: {
    width: '48%',
    minHeight: 75,
    backgroundColor: '#DADADA',
    borderRadius: 9,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  menuIcon: {
    color: '#201D4B',
    fontSize: 21,
    marginRight: 7,
  },

  menuTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#201D4B',
    fontSize: 14,
  },

  menuSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 8,
    marginTop: 2,
  },

  dashboardQuestion: {
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    color: '#000000',
    fontSize: 11,
    marginTop: 5,
  },

  dashboardLogo: {
    width: 400,
    height: 185,
    alignSelf: 'center',
    marginTop: 22,
  },

  // SEARCH RECORDS
  searchScreen: {
    flex: 1,
  },

  searchScroll: {
    flex: 1,
  },

  searchContent: {
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 100,
    minHeight: '100%',
  },

  searchHeader: {
    marginBottom: 25,
  },

  searchTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 16,
    letterSpacing: 0.5,
  },

  searchBar: {
    height: 42,
    backgroundColor: '#DADADA',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    elevation: 3,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#222222',
    height: '100%',
  },

  searchIcon: {
    fontSize: 20,
    color: '#222222',
    marginLeft: 5,
  },

  resultsCard: {
    backgroundColor: '#DADADA',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 4,
  },

  resultsCount: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 10,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 5,
  },

  recordItem: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#DADADA',
    borderBottomWidth: 1,
    borderBottomColor: '#BBBBBB',
  },

  sectionLabel: {
    fontFamily: 'Inter_400Regular',
    color: '#888888',
    fontSize: 9,
    marginBottom: 3,
  },

  recordName: {
    fontFamily: 'Inter_600SemiBold',
    color: '#222222',
    fontSize: 11,
  },

  recordDate: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 9,
    marginTop: 2,
  },

  recordPlot: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 9,
    marginTop: 2,
  },

  noRecordsCard: {
    backgroundColor: '#DADADA',
    borderRadius: 8,
    padding: 18,
    alignItems: 'center',
    marginTop: 25,
    elevation: 4,
  },

  noRecordsTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 13,
    marginBottom: 7,
  },

  noRecordsText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 16,
  },

  noRecordsDivider: {
    height: 1,
    backgroundColor: '#AAAAAA',
    width: '75%',
    marginVertical: 15,
  },

  scanButton: {
    width: '100%',
    height: 39,
    borderRadius: 9,
    backgroundColor: '#104C36',
    justifyContent: 'center',
    alignItems: 'center',
  },

  scanButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 11,
  },

  // BOTTOM NAVIGATION
  bottomNav: {
    height: 48,
    width: '100%',
    backgroundColor: '#104C36',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeNavIcon: {
    backgroundColor: '#DADADA',
  },

  navIcon: {
    fontSize: 19,
    color: '#FFFFFF',
  },

  activeNavIconText: {
    color: '#104C36',
  },

  // RECORD DETAILS MODAL
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  detailsSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,
    minHeight: 330,
  },

  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  profileCircle: {
    width: 43,
    height: 43,
    borderRadius: 25,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    color: '#333333',
    fontSize: 23,
  },

  detailsNameContainer: {
    marginLeft: 12,
    flex: 1,
  },

  detailsName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    color: '#222222',
  },

  detailsDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 9,
    color: '#777777',
    marginTop: 2,
  },

  detailsFields: {
    marginTop: 3,
  },

  detailGroup: {
    marginBottom: 12,
  },

  detailLabel: {
    fontFamily: 'Inter_600SemiBold',
    color: '#222222',
    fontSize: 10,
    marginBottom: 5,
  },

  detailValueBox: {
    height: 37,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  detailValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#333333',
  },

  closeDetailsButton: {
    backgroundColor: '#104C36',
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  closeDetailsText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 12,
  },

  // QR SCANNER
  qrScreen: {
    flex: 1,
    backgroundColor: '#000000',
  },

  qrArea: {
    flex: 1,
    overflow: 'hidden',
  },

  qrOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16,76,54,0.55)',
  },

  qrContent: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  qrTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 22,
  },

  qrFrame: {
    width: 230,
    height: 230,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrCorner: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderColor: '#FFFFFF',
  },

  cornerTopLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 16,
  },

  cornerTopRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 16,
  },

  cornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 16,
  },

  cornerBottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 16,
  },

  qrScanLine: {
    width: '85%',
    height: 2,
    backgroundColor: '#FFFFFF',
    opacity: 0.85,
  },

  qrHint: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    marginTop: 22,
  },

  permissionCard: {
    width: '100%',
    backgroundColor: '#DADADA',
    borderRadius: 8,
    padding: 18,
    alignItems: 'center',
    elevation: 4,
  },

  // QR RESULT SCREENS
  qrDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16,76,54,0.7)',
  },

  qrResultScreen: {
    flex: 1,
  },

  qrResultCenter: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 40,
  },

  qrCard: {
    backgroundColor: '#DADADA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 16,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  qrAvatar: {
    width: 43,
    height: 43,
    borderRadius: 25,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrAvatarIcon: {
    color: '#333333',
    fontSize: 23,
  },

  qrName: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 14,
    marginTop: 8,
  },

  qrYears: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 10,
    marginTop: 2,
  },

  qrDetailsBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 10,
    marginTop: 12,
  },

  qrDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },

  qrDetailLabel: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 9,
  },

  qrDetailValue: {
    fontFamily: 'Inter_600SemiBold',
    color: '#222222',
    fontSize: 9,
  },

  qrExpiryBadge: {
    backgroundColor: '#DCE8F5',
    borderRadius: 4,
    paddingVertical: 5,
    alignItems: 'center',
    marginTop: 4,
  },

  qrExpiryText: {
    fontFamily: 'Inter_500Medium',
    color: '#2E5FA8',
    fontSize: 8,
  },

  qrEpitaph: {
    fontFamily: 'Inter_400Regular',
    fontStyle: 'italic',
    color: '#333333',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
    marginTop: 14,
    paddingHorizontal: 6,
  },

  viewMapButton: {
    width: '100%',
    height: 34,
    borderRadius: 6,
    backgroundColor: '#2E5FA8',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },

  viewMapText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 11,
  },

  qrLikingText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 8,
    marginTop: 14,
  },

  sendFeedbackPill: {
    marginTop: 6,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#222222',
  },

  sendFeedbackPillText: {
    fontFamily: 'Inter_500Medium',
    color: '#222222',
    fontSize: 8,
  },

  qrInvalidCard: {
    backgroundColor: '#DADADA',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
    alignItems: 'center',
    elevation: 6,
  },

  qrInvalidTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 13,
    marginBottom: 6,
  },

  qrInvalidText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 16,
  },

  qrScannedText: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 8,
    textAlign: 'center',
    marginTop: 8,
  },

  scanAgainButton: {
    width: '100%',
    height: 39,
    borderRadius: 9,
    backgroundColor: '#104C36',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },

  scanAgainText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#F5F2B8',
    fontSize: 11,
  },

  // FEEDBACK
  feedbackScreen: {
    flex: 1,
    backgroundColor: '#2B6CB5',
    overflow: 'hidden',
  },

  hillWhite: {
    position: 'absolute',
    bottom: -140,
    left: '-35%',
    width: '170%',
    height: 340,
    borderRadius: 220,
    backgroundColor: '#EDEDED',
  },

  hillGreen: {
    position: 'absolute',
    bottom: -150,
    right: '-45%',
    width: '150%',
    height: 330,
    borderRadius: 220,
    backgroundColor: '#3E8E2F',
  },

  feedbackContent: {
    flex: 1,
  },

  feedbackScroll: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 30,
  },

  feedbackBanner: {
    backgroundColor: '#FF1F3D',
    borderRadius: 8,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    elevation: 4,
  },

  feedbackBannerText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 11,
  },

  feedbackTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 55,
  },

  feedbackTitleBar: {
    width: 2,
    height: 14,
    backgroundColor: '#FFFFFF',
    marginRight: 4,
  },

  feedbackTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 10,
    letterSpacing: 0.5,
  },

  feedbackCard: {
    backgroundColor: '#DADADA',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 14,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  feedbackHeading: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 11,
  },

  feedbackSubheading: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 8,
    textAlign: 'center',
    lineHeight: 12,
    marginTop: 3,
  },

  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },

  star: {
    fontSize: 24,
    color: '#F5A623',
    marginHorizontal: 3,
  },

  starHint: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 7,
    marginTop: 3,
  },

  feedbackLabel: {
    alignSelf: 'flex-start',
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 8,
    marginTop: 12,
    marginBottom: 4,
  },

  feedbackInput: {
    width: '100%',
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    paddingHorizontal: 8,
    paddingTop: 6,
    fontFamily: 'Inter_400Regular',
    fontSize: 9,
    color: '#222222',
  },

  feedbackSendButton: {
    width: '100%',
    height: 28,
    borderRadius: 5,
    backgroundColor: '#669F43',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },

  feedbackCancel: {
    fontFamily: 'Inter_500Medium',
    color: '#222222',
    fontSize: 9,
    textDecorationLine: 'underline',
    marginTop: 10,
  },
});