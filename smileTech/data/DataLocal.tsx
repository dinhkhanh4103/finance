import AsyncStorage from '@react-native-async-storage/async-storage'
import {typePassword} from 'app/redux/userInfoSlice'
import {enumTypeLogin} from 'app/type'

export type UserData = {
  id: number
  full_name?: string
  birth?: string
  email?: string
  avatar?: string
  cover_image?: string
  phone?: string
  address?: any
  gender?: number
  role?: number
  token?: {accessToken: string; refreshToken: string}
  deleted?: number
  status?: number
  position?: string
  user_name?: string
  password?: string
  isService?: number
}
const tokenKey = 'ACCESS_TOKEN'
const showIntroKey = 'SHOW_INTRO_KEY'
const isBiometryKey = 'IS_BIOMETRY_KEY'
const isBiometrics = false
const isShowIntro = true
const savePassKey = 'savePassKey'
const auth = {params: null, typeLogin: null}
const token = {accessToken: '', refreshToken: ''}
const languageKey = 'LANGUAGE'
const language = 'vi'
const tokenFirebaseKey = 'TOKEN_KEY'
const tokenFirebase = null

type languageType = 'vi' | 'en' | null

//token
async function saveToken(accessToken: string, refreshToken: string) {
  try {
    DataLocal.token = {accessToken, refreshToken}
    return AsyncStorage.setItem(tokenKey, JSON.stringify({accessToken, refreshToken}))
  } catch (e) {
    console.log(e)
  }
}
async function getToken() {
  try {
    const value = await AsyncStorage.getItem(tokenKey)
    if (value === null || value === undefined) {
      DataLocal.token = {accessToken: '', refreshToken: ''}
    } else {
      DataLocal.token = JSON.parse(value)
    }
  } catch (e) {
    DataLocal.token = {accessToken: '', refreshToken: ''}
    console.log(e)
  }
}
async function removeToken() {
  try {
    DataLocal.token = {accessToken: '', refreshToken: ''}
    return AsyncStorage.removeItem(tokenKey)
  } catch (e) {
    console.log(e)
  }
}

//ngôn ngữ
async function saveLanguage(value: languageType) {
  try {
    DataLocal.language = value
    return AsyncStorage.setItem(languageKey, JSON.stringify(value))
  } catch (e) {
    console.log(e)
  }
}
async function getLanguage() {
  try {
    const value = await AsyncStorage.getItem(languageKey)
    if (value === null || value === undefined) {
      DataLocal.language = null
    } else {
      DataLocal.language = JSON.parse(value)
    }
  } catch (e) {
    DataLocal.language = null
    console.log(e)
  }
}

//lưu param dùng cho đăng nhập vân tay, sinh trắc học
async function saveAuth(params: any, typeLogin: enumTypeLogin) {
  try {
    DataLocal.auth = {params, typeLogin}
    return AsyncStorage.setItem(savePassKey, JSON.stringify({params, typeLogin}))
  } catch (e) {
    console.log(e)
  }
}
async function getAuth() {
  try {
    const value = await AsyncStorage.getItem(savePassKey)
    if (value === null || value === undefined) {
      DataLocal.auth = {params: null, typeLogin: null}
    } else {
      DataLocal.auth = JSON.parse(value)
    }
  } catch (e) {
    // DataLocal.token = {accessToken: '', refreshToken: ''}
    console.log(e)
  }
}
async function removeAuth() {
  try {
    DataLocal.auth = {params: null, typeLogin: null}
    return AsyncStorage.removeItem(savePassKey)
  } catch (e) {
    console.log(e)
  }
}
//lưu trạng thái đã có biometrics hay chưa, nếu có thì ẩn modal, nếu chưa thì hiện modal
async function getBiometrics() {
  try {
    const value = await AsyncStorage.getItem(isBiometryKey)
    if (value === null || value === undefined) {
      DataLocal.isBiometrics = false
    } else {
      DataLocal.isBiometrics = JSON.parse(value)
    }
  } catch (e) {
    DataLocal.isBiometrics = false
    console.log(e)
  }
}
async function saveBiometrics(value: boolean) {
  try {
    DataLocal.isBiometrics = value
    return AsyncStorage.setItem(isBiometryKey, JSON.stringify(value))
  } catch (e) {
    console.log(e)
  }
}

//lưu trạng thái đã có biometrics hay chưa, nếu có thì ẩn modal, nếu chưa thì hiện modal
async function getIsShowIntro() {
  try {
    const value = await AsyncStorage.getItem(showIntroKey)
    if (value === null || value === undefined) {
      DataLocal.isShowIntro = true
    } else {
      DataLocal.isShowIntro = JSON.parse(value)
    }
  } catch (e) {
    DataLocal.isShowIntro = false
    console.log(e)
  }
}
async function saveIsShowIntro(value: boolean) {
  try {
    DataLocal.isShowIntro = value
    return AsyncStorage.setItem(showIntroKey, JSON.stringify(value))
  } catch (e) {
    console.log(e)
  }
}
//firebase:
async function saveTokenDevice(value: string) {
  try {
    DataLocal.tokenDevice = value
    return AsyncStorage.setItem(tokenFirebaseKey, JSON.stringify(value))
  } catch (e) {
    console.log(e)
  }
}

async function getTokenDevice() {
  try {
    const value = await AsyncStorage.getItem(tokenFirebaseKey)
    if (value === null || value === undefined) {
      DataLocal.tokenDevice = null
    } else {
      DataLocal.tokenDevice = JSON.parse(value)
    }
  } catch (e) {
    DataLocal.tokenDevice = null
    console.log(e)
  }
}
async function removeTokenDevice() {
  try {
    DataLocal.tokenDevice = null
    return AsyncStorage.removeItem(tokenFirebaseKey)
  } catch (e) {
    console.log(e)
  }
}

async function getAll() {
  await getToken()
  await getAuth()
  await getBiometrics()
  await getLanguage()
  await getIsShowIntro()
}
async function removeAll() {
  await removeToken()
  await saveIsShowIntro(true)
  // await removeAuth()
  // await saveBiometrics(false)
}

type DataLocalType = {
  removeAll: any
  getAll: any
  getToken: any
  saveToken: any
  removeToken: any
  token: {accessToken: string; refreshToken: string}
  isBiometrics: boolean
  isShowIntro: boolean
  auth: {params: any; typeLogin: enumTypeLogin | null}
  language: languageType
  removeAuth: () => {}
  getAuth: () => {}
  saveAuth: (params: any, typeLogin: enumTypeLogin) => {}
  saveLanguage: (value: languageType) => void
  getLanguage: () => {}
  getBiometrics: () => {}
  saveBiometrics: (value: boolean) => {}
  getIsShowIntro: () => {}
  saveIsShowIntro: (value: boolean) => {}

  tokenDevice: any
  saveTokenDevice: (value: string) => Promise<void>
  getTokenDevice: () => Promise<void>
  removeTokenDevice: () => Promise<void>
}
const DataLocal: DataLocalType = {
  language,
  getLanguage,
  saveLanguage,
  removeAll,
  getAll,
  getToken,
  saveToken,
  removeToken,
  token,
  auth,
  saveAuth,
  getAuth,
  removeAuth,
  isBiometrics,
  getBiometrics,
  saveBiometrics,
  isShowIntro,
  getIsShowIntro,
  saveIsShowIntro,
  tokenDevice: tokenFirebase,
  saveTokenDevice,
  getTokenDevice,
  removeTokenDevice,
}

export default DataLocal
