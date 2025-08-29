import messaging, {FirebaseMessagingTypes, firebase} from '@react-native-firebase/messaging'
import {Platform} from 'react-native'
import {apiKey, senderId} from './Config'

export const firebaseConfig = {
  apiKey: apiKey,
  authDomain: 'bankcs-333.firebaseapp.com',
  projectId: 'bankcs-333',
  storageBucket: 'bankcs-333.appspot.com',
  messagingSenderId: senderId,
  appId: '1:565120686781:ios:e14b7fd1970202de5535d4',
  databaseURL: 'https://bankcs-c83db.firebaseio.com',
  messaging_ios_auto_register_for_remote_messages: true,
  app_check_token_auto_refresh: true,
}

let messageListener: () => void

export const register = (
  onRegister: (token: string) => void,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onNotification: (notification: any) => void,
  onOpenNotification: (notification: FirebaseMessagingTypes.RemoteMessage) => void,
) => {
  checkPermission(onRegister)
  createNotificationListeners(onRegister, onNotification, onOpenNotification)
}

export const registerFirebase = async () => {
  if (!firebase.apps.length) {
    await firebase.initializeApp(firebaseConfig)
  }
}

export const registerAppWithFCM = async () => {
  if (Platform.OS === 'ios') {
    await messaging().registerDeviceForRemoteMessages()

    await messaging().setAutoInitEnabled(true)
  }
}

export const checkPermission = (onRegister: (token: string) => void) => {
  messaging()
    .hasPermission()
    .then(enabled => {
      if (enabled) {
        getToken(onRegister)
      } else {
        requestPermission(onRegister)
      }
    })
    .catch()
}

export const getToken = (onRegister: (token: string) => void) => {
  messaging()
    .getToken()
    .then(fcmToken => {
      if (fcmToken) {
        onRegister(fcmToken)
      }
    })
    .catch()
}

export const requestPermission = (onRegister: (token: string) => void) => {
  messaging()
    .requestPermission()
    .then(() => {
      getToken(onRegister)
    })
    .catch()
}

export const deleteToken = () => {
  messaging().deleteToken().catch()
}

export const createNotificationListeners = (
  onRegister: (token: string) => void,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onNotification: (remoteMessage: any) => void,
  // onNotification: (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => void,
  onOpenNotification: (notification: FirebaseMessagingTypes.RemoteMessage) => void,
) => {
  messageListener = messaging().onMessage(async remoteMessage => {
    if (remoteMessage) {
      // let notification: FirebaseMessagingTypes.Notification | null = null
      // if (Platform.OS === 'ios') {
      //   notification = remoteMessage.data.notification
      // } else {
      // notification = remoteMessage.notification
      // }
      // console.log('remoteMessage', remoteMessage)

      // const data = remoteMessage.data
      onNotification(remoteMessage)
    }
  })

  messaging().onNotificationOpenedApp(remoteMessage => {
    if (remoteMessage) {
      onNotification(remoteMessage)
    }
  })

  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        onOpenNotification(remoteMessage)
      }
    })

  messaging().onTokenRefresh(fcmToken => {
    try {
      onRegister(fcmToken)
    } catch (e) {
      //
    }
  })
}

export const unRegister = () => {
  messageListener()
}

export default {
  register,
  unRegister,
  registerFirebase,
  registerAppWithFCM,
  checkPermission,
  getToken,
  requestPermission,
  deleteToken,
  createNotificationListeners,
}
