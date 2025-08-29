import React, {useEffect} from 'react'
import AppProvider from '@smileTech/context/AppProvider'
import AppNavigation from 'app/navigation/AppNavigation'
import PushNotification, {Importance} from 'react-native-push-notification'
import {StatusBar} from 'react-native'
// import {enableLatestRenderer} from 'react-native-maps'

export const notifyChannel = {
  channelId: 'fcm_fallback_notification_channel1', // (required)
  channelName: 'My channel', // (required)
  channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
  playSound: true, // (optional) default: true
  soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
  importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
  vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
}
const App = () => {
  // enableLatestRenderer()

  useEffect(() => {
    PushNotification.createChannel(
      notifyChannel,
      created => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means it already existed.
    )
  }, [])
  return (
    <AppProvider>
      <StatusBar backgroundColor={'transparent'} translucent={true} barStyle={'dark-content'} />
      <AppNavigation />
    </AppProvider>
  )
}

export default App
