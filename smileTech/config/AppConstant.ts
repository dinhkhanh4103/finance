import {Dimensions, Platform} from 'react-native'

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height
const UI_WIDTH = 428

export function appSize(size: number) {
  return (windowWidth * size) / UI_WIDTH
}

const APP_ALIGNMENT_DEFAULT = 12

const AppConstant = {
  UI_WIDTH,
  WIDTH: windowWidth,
  HEIGHT: windowHeight,
  WIDTH_MARGIN_HORIZONTAL: UI_WIDTH - APP_ALIGNMENT_DEFAULT * 2,
  APP_ALIGNMENT_DEFAULT,
  IS_IOS: Platform.OS === 'ios',
  IS_ANDROID: Platform.OS === 'android',
  SMALL_DEVICE: windowWidth <= 428,
  LIST_SIZE: 10,
  TOP: Platform.OS === 'ios' ? 45 : 50,
  BOTTOM: Platform.OS === 'ios' ? 10 : 24,
  CameraPermissionStatus: {
    authorized: 'authorized',
    not_determined: 'not-determined',
    denied: 'denied',
    restricted: 'restricted',
  },

  LINK_TYPE: {
    LINK: 1,
    LINKEDIN: 2,
    FACEBOOK: 3,
    INSTAGRAM: 4,
    TWITTER: 5,
    YOUTUBE: 6,
    TIKTOK: 7,
    PINTEREST: 8,
    BEHANCE: 9,
  },
  ROLE_IN_ENTERPRISE: {
    owner: 1,
    director: 2,
    manager: 3,
    employee: 4,
    intern: 5,
  },
  TYPE_LIBRARY: {
    IMAGE: 1,
    VIDEO: 2,
    FILE: 3,
  },
  TYPE_FILE: {
    NOTICE_DOCUMENT: 1,
    RESEARCH_DOCUMENT: 2,
  },
  TYPE_OF_LIST_ENTERPRISE: {
    JOINED: 1,
    FORYOU: 2,
    OUSTANDING: 3,
    NEW: 4,
  },
}

export default AppConstant
