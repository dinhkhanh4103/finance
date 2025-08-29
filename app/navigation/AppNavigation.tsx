import React, {useEffect, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import AppConstant from '@smileTech/config/AppConstant'
import {RootState} from 'app/redux/store'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import MainNavigator from './MainNavigator'
import AppBlock from '@smileTech/elements/AppBlock'
import AuthNavigator from './AuthNavigator'
import {StatusLogin} from 'app/redux/loginSlice'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import FlashScreen from './FlashScreen'

import messaging from '@react-native-firebase/messaging'
import DataLocal from '@smileTech/data/DataLocal'
import FCMService from 'app/firebase/FCMService'
import {localNotificationService} from 'app/firebase/LocalNotificationService'
import DataUtils, {checkPermissionNotification} from '@smileTech/utils/DataUtils'
import ModalLoginOther from 'app/component/modal/ModalLoginOther'
import {dataType} from 'app/api/notification/listNotification.type'
import {saveUserLocation, setTokenDevice} from 'app/redux/userInfoSlice'
import {useCheckAndRequestPermission} from '@smileTech/utils/CheckPermission'
import Geolocation from '@react-native-community/geolocation'
import FAB from 'react-native-animated-fab'
import Supporter from 'app/component/animation/Supporter'
import light from '@smileTech/theme/light'
import {useCreateChat} from 'app/api/chat/chat'
import HandleLoading from 'app/component/modal/HandleLoading'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from './params'
import codePush from 'react-native-code-push'
import HandleCheckCodePush from 'app/component/modal/HandleCheckCodePush'

export default function AppNavigation() {
  const {mutate, isLoading: isLoadingChat} = useCreateChat()

  const isLogin = useSelector((state: RootState) => state.loginSlice.state)
  const [isLoading, setIsLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const dispatch = useDispatch()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const {t} = useTranslation()
  const checkAndRequestPermission = useCheckAndRequestPermission()
  // const [title, setTitle] = useState('')
  const [dataModal, setDataModal] = useState<dataType>({
    name: 'Đã có yêu cầu đăng nhập bằng email tuanphamnd99@gmail.com',
    body: 'Đã có yêu cầu đăng nhập bằng email tuanphamnd99@gmail.com',
    user_id: '82',
    type_id: '82',
    title: 'Yêu cầu đăng nhập',
    id: '53',
    otp: '442372',
    type: '7',
    content: 'Đã có yêu cầu đăng nhập bằng email tuanphamnd99@gmail.com',
  })

  const [restartAllowed, setRestartAllowed] = useState(false)
  const [progress, setProgress] = useState<boolean>()
  const [syncMessage, setSyncMessage] = useState('')
  // const codePushDownloadDidProgress = progress => {
  //   if (progress) {
  //     console.log('Downloading ' + progress.receivedBytes + ' of ' + progress)
  //   }
  //   setProgress(progress)
  // }
  const codePushStatusDidChange = syncStatus => {
    //console.log('codePushStatusDidChange: ', syncStatus, codePush.SyncStatus)

    switch (syncStatus) {
      case codePush.SyncStatus.CHECKING_FOR_UPDATE:
        setProgress(true)
        setSyncMessage('CHECKING_FOR_UPDATE')
        break
      case codePush.SyncStatus.DOWNLOADING_PACKAGE:
        setProgress(true)
        setSyncMessage('DOWNLOADING_PACKAGE')
        break
      case codePush.SyncStatus.AWAITING_USER_ACTION:
        setProgress(true)
        setSyncMessage('AWAITING_USER_ACTION')
        break
      case codePush.SyncStatus.INSTALLING_UPDATE:
        setProgress(true)
        setSyncMessage('INSTALLING_UPDATE')
        break
      case codePush.SyncStatus.UP_TO_DATE:
        setProgress(false)
        setSyncMessage('UP_TO_DATE')
        break
      case codePush.SyncStatus.UPDATE_IGNORED:
        setProgress(false)
        setSyncMessage('UPDATE_IGNORED')
        break
      case codePush.SyncStatus.UPDATE_INSTALLED:
        setProgress(false)
        setSyncMessage('UPDATE_INSTALLED')
        break
      case codePush.SyncStatus.UNKNOWN_ERROR:
        setProgress(false)
        setSyncMessage('UNKNOWN_ERROR')
        break
      // case codePush.SyncStatus.SYNC_IN_PROGRESS:
      //   // setProgress(true)
      //   setSyncMessage('SYNC_IN_PROGRESS')
      //   break
    }
  }
  // codePush.sync({}, codePushStatusDidChange)
  useEffect(() => {
    console.log('syncMessage: ', syncMessage)
  }, [syncMessage])
  const onToggleModal = () => setIsVisible(i => !i)
  useEffect(() => {
    const clearLoading = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false)
        dispatch(StatusLogin(false))
        showFlashMessageError(t(LanguageType.reLogin))
      }
    }, 6000)
    return () => {
      clearTimeout(clearLoading)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading])
  useEffect(() => {
    asyncData()
    if (AppConstant.IS_ANDROID) {
      const text = AppConstant.IS_ANDROID
        ? 'android.permission.ACCESS_FINE_LOCATION'
        : 'ios.permission.LOCATION_WHEN_IN_USE'
      checkAndRequestPermission(text).then(() => {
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
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const goToChatScreen = () => {
    mutate(
      {
        sender: userInfo.id,
        receiver: 2,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            if (succ?.data?.id) {
              navigate('ChatScreen', {roomId: succ.data.id})
            }
          } else {
            showFlashMessageError(t(LanguageType.errorNetwork))
          }
        },
        onError() {
          showFlashMessageError(t(LanguageType.errorNetwork))
        },
      },
    )
  }
  const handleNotification = async () => {
    await checkPermissionNotification()

    FCMService?.registerFirebase().then(async r => {
      await FCMService?.registerAppWithFCM()
      console.log(r)

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      messaging().setBackgroundMessageHandler(async (remoteMessage: any) => {
        console.log('Message handled in the background!', remoteMessage)
      })
      FCMService?.register(onRegister, onNotification, onOpenNotification)
      localNotificationService.configure(onOpenNotification)
    })

    function onRegister(token: string) {
      console.log('device token', token)
      if (token) {
        dispatch(setTokenDevice(token))
      }
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function onNotification(notify: any) {
      const options = {
        soundName: 'default',
        playSound: true,
        ...notify?.android,
      }
      console.log('notifi 1111:', notify)
      // setTitle(notify.title)
      setDataModal(notify.data)
      if (notify.notification.title === 'Yêu cầu đăng nhập') {
        setIsVisible(true)
      } else if (notify.notification.title === 'Thông báo xác thực thành công') {
        setIsVisible(false)
        DataLocal.removeAll().then(dispatch(StatusLogin(false)))
      }

      localNotificationService.showNotification(
        1,
        notify.notification.title,
        notify.notification.body,
        notify,
        options,
      )
      // dispatch(setNotify({isNotify: true}))
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function onOpenNotification(notify: any) {
      //Hàm này được gọi khi bấm vào (có thông báo mới chạy hàm này)
      console.log('bấm vào noti:', notify)

      // const options = {
      //   soundName: 'default',
      //   playSound: true,
      //   ...notify?.android,
      // }
      // setDataModal(notify?.data?.item?.data)
      setDataModal(notify.data.item.data)

      if (notify.data.title === 'Yêu cầu đăng nhập') {
        setIsVisible(true)
      }
      // localNotificationService.showNotification(
      //   1,
      //   notify.title,
      //   notify.body || notify?.message,
      //   notify.data,
      //   options,
      // )
    }
  }
  useEffect(() => {
    handleNotification()
    return () => {
      try {
        FCMService?.unRegister()
        localNotificationService.unregister()
      } catch (e) {
        //
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const asyncData = async () => {
    try {
      await DataLocal.getAll()
    } catch (error) {
      /* empty */
    }
  }
  // return <MainNavigator />
  if (isLoading) {
    return <FlashScreen setIsLoading={setIsLoading} />
  }
  return (
    <AppBlock flex>
      {isLogin ? (
        <AppBlock flex>
          <MainNavigator />
          <FAB
            renderSize={70}
            rightOffset={0}
            leftOffset={0}
            backgroundColor={light.transparent}
            borderRadius={50}
            onPress={goToChatScreen}>
            <Supporter />
          </FAB>
          <HandleLoading isVisible={isLoadingChat} />
        </AppBlock>
      ) : (
        <AuthNavigator />
      )}
      {isVisible && dataModal ? (
        <ModalLoginOther isVisible={isVisible} onClose={onToggleModal} data={dataModal} />
      ) : null}
      {progress && <HandleCheckCodePush isVisible={progress} text={syncMessage} />}
    </AppBlock>
  )
}
