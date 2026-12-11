import { StyleSheet } from 'react-native';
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

  welcomeText: {
    fontFamily: 'Inter_700Bold',
    color: '#f8f8f9',
    fontSize: 30,
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 70,
    fontStyle: 'italic',
  },

 mainLogo: {
  width: 700,
  height: 500,
  marginTop: -50,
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
    backgroundColor: '#1B264C',
  },

  orText: {
    fontFamily: 'Inter_600SemiBold',
    marginHorizontal: 12,
    color: '#1B264C',
    fontSize: 14,
  },

  // SPLASH SCREEN
  splashContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  splashLogo: {
    width: 320,
    height: 240,
    marginBottom: 20,
  },

  splashTagPill: {
    paddingVertical: 9,
    paddingHorizontal: 26,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(223, 244, 120, 0.5)',
    backgroundColor: 'rgba(36, 60, 44, 0.65)',
  },

  splashTagText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#DFF478',
    fontSize: 12,
    letterSpacing: 3,
  },

  // BUTTONS
  mainButton: {
    width: '88%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  greenButton: {
    backgroundColor: '#7A9445',
    alignSelf: 'center',
  },

  fullWidthButton: {
    width: '100%',
  },

  navyButton: {
    backgroundColor: '#1B264C',
    alignSelf: 'center',
  },

  buttonText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
    letterSpacing: 0.5,
  },

  // LOGIN AND SIGNUP
  screenContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: '10%',
  },

  smallLogo: {
    width: 300,
    height: 150,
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
    fontSize: 16,
  },

  cardScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 200,
  },

  formCard: {
    backgroundColor: 'rgba(230, 235, 225, 0.92)',
    borderRadius: 16,
    padding: 22,
    elevation: 8,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  cardTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 22,
    textAlign: 'center',
  },

  cardSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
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
    color: '#1B264C',
    fontSize: 14,
    marginBottom: 7,
  },

  input: {
    fontFamily: 'Inter_400Regular',
    height: 46,
    borderWidth: 1,
    borderColor: '#D3DCCB',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#1B264C',
    backgroundColor: '#FFFFFF',
  },

  inputWrap: {
    justifyContent: 'center',
  },

  inputWithEye: {
    paddingRight: 44,
  },

  eyeButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 44,
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
  },

  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  linkText: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 13,
  },

  link: {
    fontFamily: 'Inter_700Bold',
    color: '#3374B4',
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  // Tagline pill at the bottom of login / signup
  tagWrap: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  tagPill: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(223, 244, 120, 0.5)',
    backgroundColor: 'rgba(36, 60, 44, 0.65)',
  },

  tagPillText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#DFF478',
    fontSize: 11,
    letterSpacing: 3,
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
    marginTop: 25,
    fontFamily: 'Inter_800ExtraBold',
    color: '#FFFFFF',
    fontSize: 30,
    letterSpacing: 1.5,
  },

  aboutCard: {
    marginTop: 12,
    backgroundColor: '#E6EBE1',
    borderRadius: 18,
    padding: 20,
    elevation: 8,
    borderTopWidth: 5,
    borderTopColor: '#7A9445',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  // About GRAVE photo box (tap to open)
  aboutPhotoCard: {
    marginTop: 18,
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  aboutPhoto: {
    width: '100%',
    height: 150,
    justifyContent: 'flex-end',
  },

  aboutPhotoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(36, 60, 44, 0.55)',
  },

  aboutPhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },

  aboutPhotoTextWrap: {
    flex: 1,
    paddingRight: 10,
  },

  aboutPhotoTitle: {
    fontFamily: 'Inter_800ExtraBold',
    color: '#FFFFFF',
    fontSize: 30,
    letterSpacing: 0.5,
    textShadowColor: '#1B264C',
    textShadowOffset: { width: 0, height: 4 },
    textShadowOpacity: 0.25,
    textShadowRadius: 10,
  },

  aboutPhotoHint: {
    fontFamily: 'Inter_500Medium',
    color: '#DFF478',
    fontSize: 13,
    marginTop: 2,
    textShadowColor: '#1B264C',
    textShadowOffset: { width: 0, height: 2 },
    textShadowOpacity: 0.25,
    textShadowRadius: 6,
  },

  aboutChevron: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DFF478',
    justifyContent: 'center',
    alignItems: 'center',
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#243C2C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  stepNumText: {
    fontFamily: 'Inter_700Bold',
    color: '#DFF478',
    fontSize: 13,
  },

  stepText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 14,
    lineHeight: 20,
  },

  aboutTitle: {
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    color: '#1B264C',
    fontSize: 24,
    marginBottom: 10,
  },

  aboutDescription: {
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 14,
    textAlign: 'center',
  },

  cemeteryPhoto: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 14,
  },

  howTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: '#1B264C',
    marginBottom: 6,
  },

  howText: {
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 14,
    lineHeight: 22,
  },

  rememberText: {
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    color: '#7A9445',
    fontSize: 13,
    marginTop: 16,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  menuCard: {
    width: '48%',
    minHeight: 120,
    backgroundColor: '#E6EBE1',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'column',
    alignItems: 'flex-start',
    elevation: 5,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  menuIcon: {
    color: '#DFF478',
    fontSize: 20,
    marginBottom: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    overflow: 'hidden',
    backgroundColor: '#243C2C',
    lineHeight: 38,
    textAlign: 'center',
  },

  menuTextWrap: {
    width: '100%',
  },

  menuTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 14,
  },

  menuSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 2,
  },

  dashboardQuestion: {
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 8,
    textShadowColor: '#1B264C',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    textShadowOpacity: 0.5,
  },

  dashboardLogo: {
    width: 300,
    height: 150,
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
    paddingTop: 45,
    paddingBottom: 35,
    minHeight: '100%',
  },

  searchHeader: {
    marginBottom: 25,
  },

  searchTitle: {
    marginTop: 25,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 30,
    letterSpacing: 0.5,
  },

  searchBar: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 4,
    marginBottom: 20,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#1B264C',
    height: '100%',
  },

  searchIcon: {
    fontSize: 24,
    color: '#1B264C',
    marginLeft: 5,
  },

  resultsCard: {
    backgroundColor: '#E6EBE1',
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 4,
  },

  resultsCount: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 13,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 7,
  },

  recordItem: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: '#E6EBE1',
    borderBottomWidth: 1,
    borderBottomColor: '#D3DCCB',
  },

  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    color: '#7A9445',
    fontSize: 12,
    marginBottom: 4,
    letterSpacing: 1,
  },

  recordName: {
    fontFamily: 'Inter_600SemiBold',
    color: '#1B264C',
    fontSize: 15,
  },

  recordDate: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
    marginTop: 4,
  },

  recordPlot: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
    marginTop: 3,
  },

  noRecordsCard: {
    backgroundColor: '#E6EBE1',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginTop: 25,
    elevation: 4,
  },

  noRecordsTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 17,
    marginBottom: 9,
  },

  noRecordsText: {
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },

  noRecordsDivider: {
    height: 1,
    backgroundColor: '#D3DCCB',
    width: '75%',
    marginVertical: 15,
  },

  scanButton: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#243C2C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  scanButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  // BOTTOM NAVIGATION
  bottomNav: {
    height: 70,
    width: '100%',
    backgroundColor: '#243C2C',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    elevation: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },

  navIconContainer: {
    width: 42,
    height: 42,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeNavIcon: {
    backgroundColor: '#DFF478',
  },

  navIcon: {
    fontSize: 30,
    color: '#FFFFFF',
  },

  activeNavIconText: {
    color: '#243C2C',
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
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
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
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#D3DCCB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    color: '#1B264C',
    fontSize: 30,
  },

  detailsNameContainer: {
    marginLeft: 12,
    flex: 1,
  },

  detailsName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: '#1B264C',
  },

  detailsDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#59789F',
    marginTop: 3,
  },

  detailsFields: {
    marginTop: 3,
  },

  detailGroup: {
    marginBottom: 12,
  },

  detailLabel: {
    fontFamily: 'Inter_600SemiBold',
    color: '#1B264C',
    fontSize: 13,
    marginBottom: 5,
  },

  detailValueBox: {
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#E6EBE1',
  },

  detailValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#1B264C',
  },

  closeDetailsButton: {
    backgroundColor: '#243C2C',
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  closeDetailsText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 14,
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
    backgroundColor: 'rgba(36,60,44,0.55)',
  },

  qrContent: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  qrTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 20,
    marginBottom: 25,
    marginTop: 35,
  },

  qrFrame: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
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
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 25,
  },

  permissionCard: {
    width: '100%',
    backgroundColor: '#E6EBE1',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    elevation: 4,
  },

  // QR RESULT SCREENS
  qrDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(36,60,44,0.7)',
  },

  qrResultScreen: {
    flex: 1,
  },

  qrResultCenter: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 25,
  },

  qrCard: {
    backgroundColor: '#E6EBE1',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  qrAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D3DCCB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrAvatarIcon: {
    color: '#1B264C',
    fontSize: 27,
  },

  qrName: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 17,
    marginTop: 10,
    textAlign: 'center',
  },

  qrYears: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 13,
    marginTop: 4,
  },

  qrDetailsBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },

  qrDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },

  qrDetailLabel: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
  },

  qrDetailValue: {
    fontFamily: 'Inter_600SemiBold',
    color: '#1B264C',
    fontSize: 12,
  },

  qrExpiryBadge: {
    backgroundColor: '#E6EBE1',
    borderRadius: 4,
    paddingVertical: 7,
    alignItems: 'center',
    marginTop: 5,
  },

  qrExpiryText: {
    fontFamily: 'Inter_500Medium',
    color: '#3374B4',
    fontSize: 12,
  },

  qrEpitaph: {
    fontFamily: 'Inter_400Regular',
    fontStyle: 'italic',
    color: '#1B264C',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 15,
    paddingHorizontal: 6,
  },

  viewMapButton: {
    width: '100%',
    height: 40,
    borderRadius: 12,
    backgroundColor: '#3374B4',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  viewMapText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  qrLikingText: {
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 12,
    marginTop: 14,
  },

  sendFeedbackPill: {
    marginTop: 7,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1B264C',
  },

  sendFeedbackPillText: {
    fontFamily: 'Inter_500Medium',
    color: '#1B264C',
    fontSize: 12,
  },

  qrInvalidCard: {
    backgroundColor: '#E6EBE1',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 22,
    alignItems: 'center',
    elevation: 6,
  },

  qrInvalidTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 17,
    marginBottom: 8,
  },

  qrInvalidText: {
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },

  qrScannedText: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  },

  scanAgainButton: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#243C2C',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  scanAgainText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#DFF478',
    fontSize: 14,
  },

  // FEEDBACK
  feedbackScreen: {
    flex: 1,
    backgroundColor: '#3374B4',
    overflow: 'hidden',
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
    backgroundColor: '#7A9445',
    borderRadius: 8,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    elevation: 4,
  },

  feedbackBannerText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  feedbackTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40,
  },

  feedbackTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 24,
    letterSpacing: 0.5,
  },

  feedbackCard: {
    marginTop: 100,
    backgroundColor: '#E6EBE1',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    alignItems: 'center',
    elevation: 8,
    borderTopWidth: 5,
    borderTopColor: '#7A9445',
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  feedbackHeading: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 24,
  },

  feedbackSubheading: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 5,
  },

  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },

  star: {
    fontSize: 40,
    color: '#7A9445',
    marginHorizontal: 4,
  },

  starHint: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
    marginTop: 5,
  },

  feedbackLabel: {
    alignSelf: 'flex-start',
    fontFamily: 'Inter_400Regular',
    color: '#1B264C',
    fontSize: 13,
    marginTop: 15,
    marginBottom: 6,
  },

  feedbackInput: {
    width: '100%',
    height: 85,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D3DCCB',
    paddingHorizontal: 10,
    paddingTop: 9,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#1B264C',
  },

  feedbackSendButton: {
    width: '100%',
    height: 40,
    borderRadius: 12,
    backgroundColor: '#7A9445',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },

  feedbackCancel: {
    fontFamily: 'Inter_500Medium',
    color: '#1B264C',
    fontSize: 13,
    marginTop: 12,
  },

  // PROFILE SETTINGS
  settingsScreen: {
    flex: 1,
    backgroundColor: '#E6EBE1',
  },

  settingsBlueScreen: {
    flex: 1,
    backgroundColor: '#3374B4',
  },

  // Blue top bar. The profile photo overlaps its bottom edge.
  settingsHeader: {
    height: 150,
    backgroundColor: '#3374B4',
    paddingTop: 66,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  settingsTitle: {
    fontFamily: 'Inter_800ExtraBold',
    color: '#FFFFFF',
    fontSize: 30,
    letterSpacing: 1,
  },

  settingsAvatarWrap: {
    alignSelf: 'center',
    marginTop: -42,
    zIndex: 2,
  },

  settingsAvatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#D3DCCB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#7A9445',
    overflow: 'hidden',
  },

  settingsAvatarIcon: {
    fontSize: 42,
    color: '#1B264C',
  },

  avatarBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#7A9445',
    borderWidth: 2,
    borderColor: '#E6EBE1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarBadgeText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
  },

  settingsBody: {
    flex: 1,
    justifyContent: 'space-between',
  },

  profileInfo: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 26,
  },

  settingsName: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 18,
  },

  settingsEmail: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 13,
    marginTop: 3,
  },

  // Label and rows share the same 16px side margin so their edges line up.
  settingsSectionLabel: {
    fontFamily: 'Inter_700Bold',
    color: '#7A9445',
    fontSize: 12,
    letterSpacing: 1.5,
    marginHorizontal: 20,
    marginBottom: 10,
  },

  settingsRow: {
    height: 56,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 14,
    elevation: 3,
    shadowColor: '#1B264C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },

  settingsRowIcon: {
    fontSize: 18,
    color: '#243C2C',
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
    backgroundColor: '#E6EBE1',
    lineHeight: 34,
    textAlign: 'center',
    marginRight: 12,
  },

  settingsRowText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#1B264C',
    fontSize: 14,
    flex: 1,
  },

  settingsArrow: {
    fontSize: 20,
    color: '#7A9445',
  },

  // EDIT PROFILE
  // top = header height (150) + 8
  settingsBackAbsolute: {
    position: 'absolute',
    top: 158,
    left: 20,
    zIndex: 3,
  },

  settingsBackTextDark: {
    fontFamily: 'Inter_600SemiBold',
    color: '#1B264C',
    fontSize: 14,
  },

  editFormContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 30,
  },

  changePhotoTouchable: {
    alignSelf: 'center',
  },

  changePhotoText: {
    fontFamily: 'Inter_500Medium',
    color: '#3374B4',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },

  // CHANGE PASSWORD
  changePasswordContent: {
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 35,
  },

  settingsBack: {
    alignSelf: 'flex-start',
    marginBottom: 14,
  },

  settingsFormCard: {
    backgroundColor: '#E6EBE1',
    borderRadius: 14,
    padding: 20,
    elevation: 5,
  },

  // CHANGES SAVED BANNER
  savedBanner: {
    position: 'absolute',
    top: 58,
    left: 24,
    right: 24,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#7A9445',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 10,
  },

  savedBannerText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  savedBack: {
    alignSelf: 'flex-start',
    marginTop: 18,
    marginBottom: 20,
  },

  // SAVE MEMORIAL
  saveMemorialButton: {
    width: '100%',
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#243C2C',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  saveMemorialText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#243C2C',
    fontSize: 13,
  },

  // LOG OUT
  logoutButton: {
    width: '55%',
    height: 46,
    backgroundColor: '#FF5C34',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 50,
    elevation: 4,
  },

  logoutButtonText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
    letterSpacing: 0.5,
  },

  profileImage: {
    width: '100%',
    height: '100%',
  },

  // LOG OUT CONFIRMATION
  logoutOverlay: {
    flex: 1,
    backgroundColor: '#3374B4',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  logoutCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#E6EBE1',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    elevation: 6,
  },

  logoutIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFE1DA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  logoutIcon: {
    fontSize: 20,
    color: '#FF5C34',
  },

  logoutTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#1B264C',
    fontSize: 16,
    textAlign: 'center',
  },

  logoutSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#59789F',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 6,
    marginBottom: 18,
  },

  logoutConfirmButton: {
    width: '100%',
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FF5C34',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutConfirmText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 14,
  },

  logoutCancelButton: {
    width: '100%',
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFC4B5',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  logoutCancelText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FF5C34',
    fontSize: 14,
  },
});
export default styles;