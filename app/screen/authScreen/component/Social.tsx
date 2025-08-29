import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useRef, useState} from 'react'
import AppBlock from '../../../../smileTech/elements/AppBlock'
import appleAuth from '@invertase/react-native-apple-authentication'
import AppConstant, {appSize} from '../../../../smileTech/config/AppConstant'
import IconGoogle from 'assets/icon/IconGoogle'
import {GoogleSignin} from '@react-native-google-signin/google-signin'
import DataUtils from '@smileTech/utils/DataUtils'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {useDispatch, useSelector} from 'react-redux'
import DataLocal from '@smileTech/data/DataLocal'
import {StatusLogin} from 'app/redux/loginSlice'
import {useLoginApple, useLoginGG} from 'app/api/auth/auth'
import HandleLoading from 'app/component/modal/HandleLoading'
import {setDataUser} from 'app/redux/userInfoSlice'
import {enumIs_authenticated, enumTypeLogin} from 'app/type'
import DeviceInfo from 'react-native-device-info'
import ModalInputOTP from 'app/component/modal/ModalInputOTP'
import {ResponseLogin} from 'app/api/auth/auth.type'
import {RootState} from 'app/redux/store'

GoogleSignin.configure({
  webClientId: '879940033634-int036dhjck6l5sifqgs961ge46k8qap.apps.googleusercontent.com',
  // webClientId: '914446683132-iki0j9ikmmantiadmrbdko3h04okjskt.apps.googleusercontent.com',
  // webClientId: '914446683132-iki0j9ikmmantiadmrbdko3h04okjskt.apps.googleusercontent.com',
  // iosClientId: '565120686781-nvh81ufvptmrq7lskbaieit6eqsi346s.apps.googleusercontent.com',
  iosClientId: '879940033634-p70soa0sn661cntatd46ah8tfha0ljom.apps.googleusercontent.com',
  scopes: ['email', 'profile'],
  offlineAccess: true,
})
export default function Social() {
  const {mutate, isLoading} = useLoginGG()
  const {mutate: mutateApple, isLoading: isLoadingApple} = useLoginApple()

  const dispatch = useDispatch()
  const {tokenDevice} = useSelector((state: RootState) => state.userInfoSlice)
  const [device_name, setDevice_name] = useState('')
  const [unique_id, setUnique_id] = useState('')
  const [response, setResponse] = useState<ResponseLogin>({} as ResponseLogin)
  const [showModalOTP, setShowModalOTP] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const param = useRef<any>()
  const handleLoading = isLoading || isLoadingApple || !unique_id || !device_name
  const onToggleModalOTP = () => setShowModalOTP(i => !i)

  const onHandleSuccess = () => {
    DataLocal.saveAuth(param.current, param.current.type)

    showFlashMessageSuccess(response)
    dispatch(
      setDataUser({
        ...response.data?.data_user,
        showModalVerify: response.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
      }),
    )
    dispatch(StatusLogin(true))
  }
  const signIn = async () => {
    try {
      // await GoogleSignin.hasPlayServices()
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true}) // <-- Add this

      const userInfo = await GoogleSignin.signIn()
      //   const currentUser = await GoogleSignin.getCurrentUser()
      // console.log('userInfo: ', userInfo)
      if (unique_id) {
        const paramGG = {
          ...userInfo,
          token_device: tokenDevice,
          unique_id,
          device_name,
          type: enumTypeLogin.GOOGLE,
        }
        param.current = paramGG
        mutate(paramGG, {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)
              //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị

              // if (succ?.data?.data_user?.unique_id === DataLocal.auth.params.unique_id) {
              // console.log(1)

              // if (true) {
              DataLocal.saveAuth(paramGG, enumTypeLogin.GOOGLE)

              showFlashMessageSuccess(succ)
              dispatch(
                setDataUser({
                  ...succ.data?.data_user,
                  showModalVerify: succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
                }),
              )
              dispatch(StatusLogin(true))
              // DataLocal.saveBiometrics(false)
              // } else {
              //   setResponse(succ)
              //   setShowModalOTP(true)
              // }
            } else {
              showFlashMessageError(succ)
            }
          },
          onError(err) {
            showFlashMessageError(err)
          },
        })
      }
    } catch (error) {
      console.log(error)
      showFlashMessageError(error)
    } finally {
      null
    }
  }

  const onAppleButtonPress = async () => {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      })
      const tokenKey = appleAuthRequestResponse.identityToken
      const paramApple = {
        access_token: tokenKey,
        response: appleAuthRequestResponse,
        token_device: tokenDevice,
        unique_id,
        device_name,
        type: enumTypeLogin.APPLE,
      }
      param.current = paramApple

      mutateApple(paramApple, {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)
            //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị

            if (
              succ?.data?.data_user?.unique_id === DataLocal.auth.params.unique_id ||
              !succ?.data?.data_user?.unique_id
            ) {
              // if (true) {
              DataLocal.saveAuth(paramApple, enumTypeLogin.APPLE)
              showFlashMessageSuccess(succ)
              dispatch(
                setDataUser({
                  ...succ.data?.data_user,
                  showModalVerify: succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
                }),
              )
              dispatch(StatusLogin(true))
              // DataLocal.saveBiometrics(false)
            } else {
              setResponse(succ)
              setShowModalOTP(true)
            }
          } else {
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      })
    } catch (err) {
      // showFlashMessageError(err)
      console.log(err)
    }
  }

  useEffect(() => {
    DeviceInfo.getUniqueId().then(r => setUnique_id(r))
    DeviceInfo.getDeviceName().then(r => setDevice_name(r))
    // setDevice_name(DeviceInfo.getModel())
  }, [])
  return (
    <AppBlock row>
      {
        <TouchableOpacity style={styles.ph12} onPress={signIn}>
          <IconGoogle />
        </TouchableOpacity>
      }

      {AppConstant.IS_IOS && (
        // <TouchableOpacity style={styles.ph12} onPress={onAppleButtonPress}>
        //   <IconApple />
        // </TouchableOpacity>
        <AppBlock />
      )}
      {
        //  <TouchableOpacity style={styles.ph12} onPress={developing}>
        //   <IconFacebook />
        // </TouchableOpacity>
      }
      <HandleLoading isVisible={handleLoading} />
      {showModalOTP && !handleLoading ? (
        <ModalInputOTP
          // isVisible={true}
          isVisible={showModalOTP}
          onClose={onToggleModalOTP}
          onHandleSuccess={onHandleSuccess}
          id={response?.data?.data_user?.id}
        />
      ) : null}
    </AppBlock>
  )
}
const styles = StyleSheet.create({
  ph12: {
    paddingHorizontal: appSize(12),
  },
})
