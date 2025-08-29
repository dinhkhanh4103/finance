import Geolocation from '@react-native-community/geolocation'
import AppConstant from '@smileTech/config/AppConstant'
import {saveUserLocation} from 'app/redux/userInfoSlice'
import {Alert, Linking} from 'react-native'
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions'

export const getPermission = async (dispatch: any) => {
  const locationPermission = AppConstant.IS_ANDROID
    ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
    : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE

  const status = await check(locationPermission)

  if (status === RESULTS.GRANTED) {
    console.log('Quyền đã được cấp, lấy vị trí...')
    getUserLocation(dispatch)
  } else if (status === RESULTS.DENIED) {
    console.log('Quyền bị từ chối, yêu cầu lại...')
    const requestStatus = await request(locationPermission) // Hỏi quyền lại
    if (requestStatus === RESULTS.GRANTED) {
      getUserLocation(dispatch)
    } else if (requestStatus === RESULTS.BLOCKED) {
      console.log('Người dùng từ chối vĩnh viễn, yêu cầu mở cài đặt...')
      showAlertSetting()
    } else {
      console.log('Người dùng vẫn từ chối quyền')
    }
  } else if (status === RESULTS.BLOCKED || status === RESULTS.UNAVAILABLE) {
    showAlertSetting()
  }
}

const getUserLocation = (dispatch: any) => {
  Geolocation.getCurrentPosition(
    position => {
      dispatch(
        saveUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      )
    },
    error => {
      console.error(error.message)
    },
    {enableHighAccuracy: true, timeout: 30000, maximumAge: 1000},
  )
}

export const showAlertSetting = () => {
  Alert.alert('Quyền vị trí bị chặn', 'Bạn cần cấp quyền truy cập vị trí trong cài đặt.', [
    {text: 'Hủy', style: 'cancel'},
    {
      text: 'Mở cài đặt',
      onPress: () => (AppConstant.IS_IOS ? Linking.openURL('app-settings:') : Linking.openSettings()),
    },
  ])
}
