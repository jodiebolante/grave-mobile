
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
    backgroundColor: '#222222',
  },

  orText: {
    fontFamily: 'Inter_600SemiBold',
    marginHorizontal: 12,
    color: '#111111',
    fontSize: 14,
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
    alignSelf: 'center',
  },

  fullWidthButton: {
    width: '100%',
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
    fontSize: 20,
    textAlign: 'center',
  },

  cardSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#29264F',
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
    color: '#201D4B',
    fontSize: 13,
    marginBottom: 7,
  },

  input: {
    fontFamily: 'Inter_400Regular',
    height: 44,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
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
    fontSize: 12,
  },

  link: {
    fontFamily: 'Inter_600SemiBold',
    color: '#201D4B',
    fontSize: 12,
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
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 30,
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
    lineHeight: 21,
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
    fontSize: 23,
    color: '#222222',
    marginBottom: 5,
  },

  howText: {
    fontFamily: 'Inter_400Regular',
    color: '#222222',
    fontSize: 13,
    lineHeight: 21,
  },

  rememberText: {
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    color: '#222222',
    fontSize: 12,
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
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  menuIcon: {
    color: '#201D4B',
    fontSize: 24,
    marginRight: 8,
  },

  menuTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#201D4B',
    fontSize: 14,
  },

  menuSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 10,
    marginTop: 3,
  },

  dashboardQuestion: {
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    color: 'rgb(245, 242, 242)',
    fontSize: 12,
    marginTop: 5,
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
    backgroundColor: '#DADADA',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 3,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#222222',
    height: '100%',
  },

  searchIcon: {
    fontSize: 24,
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
    fontSize: 12,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 7,
  },

  recordItem: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: '#DADADA',
    borderBottomWidth: 1,
    borderBottomColor: '#BBBBBB',
  },

  sectionLabel: {
    fontFamily: 'Inter_400Regular',
    color: '#888888',
    fontSize: 11,
    marginBottom: 4,
  },

  recordName: {
    fontFamily: 'Inter_600SemiBold',
    color: '#222222',
    fontSize: 14,
  },

  recordDate: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 11,
    marginTop: 4,
  },

  recordPlot: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 11,
    marginTop: 3,
  },

  noRecordsCard: {
    backgroundColor: '#DADADA',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    marginTop: 25,
    elevation: 4,
  },

  noRecordsTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 17,
    marginBottom: 9,
  },

  noRecordsText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  noRecordsDivider: {
    height: 1,
    backgroundColor: '#AAAAAA',
    width: '75%',
    marginVertical: 15,
  },

  scanButton: {
    width: '100%',
    height: 44,
    borderRadius: 9,
    backgroundColor: '#104C36',
    justifyContent: 'center',
    alignItems: 'center',
  },

  scanButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 13,
  },

  // BOTTOM NAVIGATION
  bottomNav: {
    height: 68,
    width: '100%',
    backgroundColor: '#243C2C',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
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
    backgroundColor: '#DADADA',
  },

  navIcon: {
    fontSize: 30,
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
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIcon: {
    color: '#333333',
    fontSize: 30,
  },

  detailsNameContainer: {
    marginLeft: 12,
    flex: 1,
  },

  detailsName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: '#222222',
  },

  detailsDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#777777',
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
    color: '#222222',
    fontSize: 12,
    marginBottom: 5,
  },

  detailValueBox: {
    height: 40,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },

  detailValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#333333',
  },

  closeDetailsButton: {
    backgroundColor: '#104C36',
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  closeDetailsText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 13,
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
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 25,
  },

  permissionCard: {
    width: '100%',
    backgroundColor: '#DADADA',
    borderRadius: 8,
    padding: 20,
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
    paddingHorizontal: 28,
    paddingTop: 25,
  },

  qrCard: {
    backgroundColor: '#DADADA',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  qrAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrAvatarIcon: {
    color: '#333333',
    fontSize: 27,
  },

  qrName: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 17,
    marginTop: 10,
    textAlign: 'center',
  },

  qrYears: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 12,
    marginTop: 4,
  },

  qrDetailsBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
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
    color: '#555555',
    fontSize: 11,
  },

  qrDetailValue: {
    fontFamily: 'Inter_600SemiBold',
    color: '#222222',
    fontSize: 11,
  },

  qrExpiryBadge: {
    backgroundColor: '#DCE8F5',
    borderRadius: 4,
    paddingVertical: 7,
    alignItems: 'center',
    marginTop: 5,
  },

  qrExpiryText: {
    fontFamily: 'Inter_500Medium',
    color: '#2E5FA8',
    fontSize: 10,
  },

  qrEpitaph: {
    fontFamily: 'Inter_400Regular',
    fontStyle: 'italic',
    color: '#333333',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 15,
    paddingHorizontal: 6,
  },

  viewMapButton: {
    width: '100%',
    height: 40,
    borderRadius: 6,
    backgroundColor: '#2E5FA8',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  viewMapText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    fontSize: 13,
  },

  qrLikingText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 10,
    marginTop: 14,
  },

  sendFeedbackPill: {
    marginTop: 7,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#222222',
  },

  sendFeedbackPillText: {
    fontFamily: 'Inter_500Medium',
    color: '#222222',
    fontSize: 10,
  },

  qrInvalidCard: {
    backgroundColor: '#DADADA',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 22,
    alignItems: 'center',
    elevation: 6,
  },

  qrInvalidTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 17,
    marginBottom: 8,
  },

  qrInvalidText: {
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  qrScannedText: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },

  scanAgainButton: {
    width: '100%',
    height: 44,
    borderRadius: 9,
    backgroundColor: '#104C36',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  scanAgainText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#F5F2B8',
    fontSize: 13,
  },

  // FEEDBACK
  feedbackScreen: {
    flex: 1,
    backgroundColor: '#2B6CB5',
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
    fontSize: 13,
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
    backgroundColor: '#DADADA',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  feedbackHeading: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 24,
  },

  feedbackSubheading: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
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
    color: '#F5A623',
    marginHorizontal: 4,
  },

  starHint: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 10,
    marginTop: 5,
  },

  feedbackLabel: {
    alignSelf: 'flex-start',
    fontFamily: 'Inter_400Regular',
    color: '#333333',
    fontSize: 12,
    marginTop: 15,
    marginBottom: 6,
  },

  feedbackInput: {
    width: '100%',
    height: 85,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BDBDBD',
    paddingHorizontal: 10,
    paddingTop: 9,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#222222',
  },

  feedbackSendButton: {
    width: '100%',
    height: 40,
    borderRadius: 5,
    backgroundColor: '#669F43',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },

  feedbackCancel: {
    fontFamily: 'Inter_500Medium',
    color: '#222222',
    fontSize: 12,
    marginTop: 12,
  },

  // PROFILE SETTINGS
  settingsScreen: {
    flex: 1,
    backgroundColor: '#DADADA',
  },

  settingsBlueScreen: {
    flex: 1,
    backgroundColor: '#2B6CB5',
  },

  // Blue top bar. The profile photo overlaps its bottom edge.
  settingsHeader: {
    height: 150,
    backgroundColor: '#2B6CB5',
    paddingTop: 66,
    paddingHorizontal: 24,
  },

  settingsTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 30,
    letterSpacing: 0.5,
  },

  settingsAvatarWrap: {
    alignSelf: 'center',
    marginTop: -42,
    zIndex: 2,
  },

  settingsAvatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    overflow: 'hidden',
  },

  settingsAvatarIcon: {
    fontSize: 42,
    color: '#333333',
  },

  avatarBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#669F43',
    borderWidth: 2,
    borderColor: '#DADADA',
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
    marginTop: 10,
    marginBottom: 24,
  },

  settingsName: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 15,
  },

  settingsEmail: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 11,
    marginTop: 3,
  },

  // Label and rows share the same 16px side margin so their edges line up.
  settingsSectionLabel: {
    fontFamily: 'Inter_500Medium',
    color: '#777777',
    fontSize: 10,
    letterSpacing: 0.8,
    marginHorizontal: 16,
    marginBottom: 8,
  },

  settingsRow: {
    height: 46,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E4E4',
  },

  settingsRowIcon: {
    fontSize: 16,
    color: '#104C36',
    width: 26,
  },

  settingsRowText: {
    fontFamily: 'Inter_500Medium',
    color: '#222222',
    fontSize: 13,
    flex: 1,
  },

  settingsArrow: {
    fontSize: 22,
    color: '#555555',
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
    color: '#222222',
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
    color: '#2E5FA8',
    fontSize: 12,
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
    backgroundColor: '#DADADA',
    borderRadius: 10,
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
    fontSize: 13,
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
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#104C36',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  saveMemorialText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#104C36',
    fontSize: 12,
  },

  // LOG OUT
  logoutButton: {
    width: '50%',
    height: 44,
    backgroundColor: '#E52332',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 50,
  },

  logoutButtonText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 13,
  },

  profileImage: {
    width: '100%',
    height: '100%',
  },

  // LOG OUT CONFIRMATION
  logoutOverlay: {
    flex: 1,
    backgroundColor: '#2B6CB5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  logoutCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#DADADA',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    elevation: 6,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },

  logoutIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FBD5D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  logoutIcon: {
    fontSize: 20,
    color: '#E52332',
  },

  logoutTitle: {
    fontFamily: 'Inter_700Bold',
    color: '#222222',
    fontSize: 16,
    textAlign: 'center',
  },

  logoutSubtitle: {
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 6,
    marginBottom: 18,
  },

  logoutConfirmButton: {
    width: '100%',
    height: 40,
    borderRadius: 6,
    backgroundColor: '#E52332',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutConfirmText: {
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    fontSize: 13,
  },

  logoutCancelButton: {
    width: '100%',
    height: 40,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#F08A94',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  logoutCancelText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#E52332',
    fontSize: 13,
  },
});
export default styles;
