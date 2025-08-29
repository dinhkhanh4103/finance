import {PayloadAction, createSlice} from '@reduxjs/toolkit'
import {paramRegisterType, TypeInfoUser} from 'app/api/auth/auth.type'
type typeLocation = {
  latitude: number
  longitude: number
  latitudeDelta?: number | 0.02
  longitudeDelta?: number | 0.0121
}

type initialType = {
  userInfo: TypeInfoUser
  tokenDevice: string
  userLocation: typeLocation | null
}
export type typePassword = {user_name: string; password: string}
const initialState: initialType = {
  userInfo: {} as TypeInfoUser,
  tokenDevice:
    'd8amkoV190bvimfJCxV2IU:APA91bEwPI91nJ5u96KHwrfp0kI1VEScKyqO8bgeTTl4-MIjoqmTweoYgZRBL_FzqeQhgwQ_McU8Pa9NrseqC0O1K8tANLCx-uRbPwxAvi5_Iq4LGQGsvI3lWAHk1a8cm3YM-iL_B82L',
  userLocation: null,
}

const userInfoSlice = createSlice({
  name: 'userInfoSlice',
  initialState,
  reducers: {
    setDataUser: (state: initialType, action: PayloadAction<TypeInfoUser>) => {
      state.userInfo = action.payload
    },
    setTokenDevice: (state: initialType, action: PayloadAction<string>) => {
      state.tokenDevice = action.payload
    },
    saveUserLocation: (state: initialType, action: PayloadAction<typeLocation>) => {
      state.userLocation = {...state.userLocation, ...action.payload}
    },
    setUpdateUser: (state: initialType, action: PayloadAction<paramRegisterType>) => {
      state.userInfo = {...state.userInfo, ...action.payload} as TypeInfoUser
    },
  },
})

export const {setDataUser, setTokenDevice, saveUserLocation, setUpdateUser} = userInfoSlice.actions
export default userInfoSlice.reducer
