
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
} from 'react-native';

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

// REUSABLE INPUT - MOVED OUTSIDE APP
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

// REUSABLE BUTTON - MOVED OUTSIDE APP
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

// REUSABLE BACKGROUND - MOVED OUTSIDE APP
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

// MAIN APP
export default function App() {
  const [screen, setScreen] = useState('welcome');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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

  // SCREEN 4: DASHBOARD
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
            onPress={() =>
              Alert.alert('QR Code', 'QR scanner will be implemented next.')
            }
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
            onPress={() =>
              Alert.alert('Search Records', 'Search feature will be implemented next.')
            }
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
});
