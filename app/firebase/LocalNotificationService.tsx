// import PushNotification from 'react-native-push-notification'
// import PushNotificationIOS from '@react-native-community/push-notification-ios'
// import {Platform} from 'react-native'
// import {notifyChannel} from '../../App'

// class LocalNotificationService {
//   configure = (onOpenNotification: (notification: PushNotification.Data) => void) => {
//     PushNotification.configure({
//       onRegister: function (token) {
//         // console.log('[LocalNotificationService] onRegister:', token);
//       },
//       onNotification: function (notification) {
//         if (!notification?.data) {
//           return
//         }
//         notification.userInteraction = true
//         onOpenNotification(Platform.OS === 'ios' ? notification : notification)

//         if (Platform.OS === 'ios') {
//           notification.finish(PushNotificationIOS.FetchResult.NoData)
//         }
//       },

//       permissions: {
//         alert: true,
//         badge: true,
//         sound: true,
//       },

//       popInitialNotification: true,
//       requestPermissions: true,
//     })
//   }

//   unregister = () => {
//     PushNotification.unregister()
//   }

//   showNotification = (id: number, title: string, message: string, data: any = {}, options: any = {}) => {
//     PushNotification.localNotification({
//       ...this.buildAndroidNotification(id, title, message, data, options),
//       ...this.buildIOSNotification(id, title, message, data, options),
//       title: title || '',
//       message: message || '',
//       channelId: notifyChannel.channelId,
//       playSound: options.playSound || true,
//       soundName: options.soundName || 'default',
//       userInteraction: false,
//       largeIcon: options.largeIcon || 'ic_launcher',
//     })
//   }

//   buildAndroidNotification = (
//     id: number,
//     title: string,
//     message: string,
//     data: any = {},
//     options: any = {},
//   ) => {
//     return {
//       autoCancel: true,
//       channelId: notifyChannel.channelId,
//       smallIcon: options.smallIcon || 'ic_notification',
//       bigText: data?.content || '',
//       subText: title || '',
//       vibrate: options.vibrate || true,
//       vibration: options.vibration || 1000,
//       priority: options.priority || 'high',
//       importance: options.importance || 'high',
//       alertAction: options.alertAction || 'view',
//       category: options.category || '',
//       userInfo: {
//         id: id,
//         item: data,
//       },
//     }
//   }

//   buildIOSNotification = (id: number, title: string, message: string, data: any = {}, options: any = {}) => {
//     return {
//       alertAction: options.alertAction || 'view',
//       category: options.category || '',
//       userInfo: {
//         id: id,
//         item: data,
//       },
//     }
//   }

//   cancelAllLocalNotifications = () => {
//     if (Platform.OS === 'ios') {
//       PushNotificationIOS.removeAllDeliveredNotifications()
//     } else {
//       PushNotification.cancelAllLocalNotifications()
//     }
//   }

//   removeDeliveredNotificationByID = (notificationId: string) => {
//     PushNotification.cancelLocalNotifications({id: `${notificationId}`})
//   }
// }

// export const localNotificationService = new LocalNotificationService()

import PushNotification, {PushNotificationObject} from 'react-native-push-notification'
import PushNotificationIOS from '@react-native-community/push-notification-ios'
import {Platform} from 'react-native'
import {notifyChannel} from '../../App'

class LocalNotificationService {
  configure = (onOpenNotification: (notification: PushNotificationObject) => void) => {
    PushNotification.configure({
      onRegister: function (token) {
        console.log('[LocalNotificationService] onRegister:', token)
      },
      onNotification: function (notification) {
        if (!notification?.data) {
          return
        }
        notification.userInteraction = true
        onOpenNotification(notification)

        if (Platform.OS === 'ios') {
          notification.finish(PushNotificationIOS.FetchResult.NoData)
        }
      },

      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      popInitialNotification: true,
      requestPermissions: true,
    })
  }

  unregister = () => {
    PushNotification.unregister()
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  showNotification = (id: number, title: string, message: string, data: any = {}, options: any = {}) => {
    PushNotification.localNotification({
      ...this.buildAndroidNotification(id, title, message, data, options),
      ...this.buildIOSNotification(id, title, message, data, options),
      title: title || '',
      message: message || '',
      channelId: notifyChannel.channelId,
      playSound: options.playSound || true,
      soundName: options.soundName || 'default',
      // userInteraction: false,
      largeIcon: options.largeIcon || 'ic_launcher',
    })
  }

  buildAndroidNotification = (
    id: number,
    title: string,
    message: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any = {},
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options: any = {},
  ) => ({
    autoCancel: true,
    channelId: notifyChannel.channelId,
    smallIcon: options.smallIcon || 'ic_notification',
    bigText: data?.content || '',
    subText: title || '',
    vibrate: options.vibrate || true,
    vibration: options.vibration || 1000,
    priority: options.priority || 'high',
    importance: options.importance || 'high',
    alertAction: options.alertAction || 'view',
    category: options.category || '',
    userInfo: {
      id: id,
      item: data,
    },
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  buildIOSNotification = (id: number, title: string, message: string, data: any = {}, options: any = {}) => ({
    alertAction: options.alertAction || 'view',
    category: options.category || '',
    userInfo: {
      id: id,
      item: data,
    },
  })

  cancelAllLocalNotifications = () => {
    if (Platform.OS === 'ios') {
      PushNotificationIOS.removeAllDeliveredNotifications()
    } else {
      PushNotification.cancelAllLocalNotifications()
    }
  }

  removeDeliveredNotificationByID = (notificationId: string) => {
    PushNotification.cancelLocalNotifications({id: `${notificationId}`})
  }
}

export const localNotificationService = new LocalNotificationService()
