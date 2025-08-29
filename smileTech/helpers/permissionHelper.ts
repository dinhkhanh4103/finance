import {Alert, Platform} from 'react-native'
import {check, openSettings, request, RESULTS} from 'react-native-permissions'
import {showAlertMessage} from '@smileTech/helpers/messageHelper'
import {Permission} from 'react-native-permissions/src/types'

export async function hasPermission(android: Permission, ios: Permission) {
  let isGrantedPermission = false

  const permission: Permission | undefined = Platform.select({
    android: android,
    ios: ios,
  })
  if (permission) {
    await check(permission)
      .then(async result => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            // console.log('This feature is not available (on this device / in this context)')
            isGrantedPermission = false
            break
          case RESULTS.DENIED:
            // console.log('The permission has not been requested / is denied but requestable')
            isGrantedPermission = (await request(permission)) === 'granted'
            break
          case RESULTS.LIMITED:
            // console.log('The permission is limited: some actions are possible')
            isGrantedPermission = false
            break
          case RESULTS.GRANTED:
            // console.log('The permission is granted')
            isGrantedPermission = true
            break
          case RESULTS.BLOCKED:
            // console.log('The permission is denied and not requestable anymore')
            isGrantedPermission = false
            break
        }
      })
      .catch(error => {
        Alert.alert(error + '')
      })
      .finally(() => {
        if (!isGrantedPermission) {
          showAlertMessage({
            title: 'Notification',
            message: 'You need to grant permission for the application to work',
            positiveTitle: 'SETTINGS',
            positiveOnPress: openSettings,
          })
        }
      })
  }

  return isGrantedPermission
}
