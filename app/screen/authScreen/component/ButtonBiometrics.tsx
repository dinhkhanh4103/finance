import {TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import IconTouch from 'assets/icon/IconButtonTouch'
import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics'
import DataLocal from '@smileTech/data/DataLocal'
import {showFlashMessageSuccess, showFlashMessageError} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'
import {useLogin, useLoginGG, useLoginApple} from 'app/api/auth/auth'
import {StatusLogin} from 'app/redux/loginSlice'
import {setDataUser} from 'app/redux/userInfoSlice'
import {useDispatch} from 'react-redux'
import HandleLoading from 'app/component/modal/HandleLoading'
import {enumIs_authenticated, enumTypeLogin} from 'app/type'
import ModalInputOTP from 'app/component/modal/ModalInputOTP'
import AppBlock from '@smileTech/elements/AppBlock'
import IconFaceId from 'assets/icon/IconFaceId'

const ButtonBiometrics = () => {
  const {mutate, isLoading} = useLogin()
  const dispatch = useDispatch()

  const {mutate: mutateGG, isLoading: isLoadingGG} = useLoginGG()
  const {mutate: mutateApple, isLoading: isLoadingApple} = useLoginApple()
  const [showModalOTP, setShowModalOTP] = useState(false)
  const [id, setId] = useState(-1)

  const handleLoading = isLoading || isLoadingGG || isLoadingApple
  const rnBiometrics = new ReactNativeBiometrics({allowDeviceCredentials: true})

  const [biometryName, setBiometryType] = useState('')
  const onToggleModalOTP = () => setShowModalOTP(i => !i)

  rnBiometrics.isSensorAvailable().then(resultObject => {
    const {available, biometryType} = resultObject
    if (available && biometryType === BiometryTypes.TouchID) {
      setBiometryType('TouchID')
      // console.log('TouchID is supported')
    } else if (available && biometryType === BiometryTypes.FaceID) {
      setBiometryType('FaceID')
      // console.log('FaceID is supported')
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      setBiometryType('Biometrics')
      // console.log('Biometrics is supported')
    } else {
      // console.log('Biometrics not supported')
    }
  })
  const onHandleLogin = () => {
    if (DataLocal.auth.params && DataLocal.auth.typeLogin) {
      switch (DataLocal.auth.typeLogin) {
        case enumTypeLogin.EMAIL:
          mutate(DataLocal.auth.params, {
            onSuccess(succ) {
              if (DataUtils.successfully(succ)) {
                DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)
                //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị

                if (
                  succ?.data?.data_user?.unique_id === DataLocal.auth.params.unique_id ||
                  !succ?.data?.data_user?.unique_id
                ) {
                  // if (true) {
                  showFlashMessageSuccess(succ)
                  dispatch(StatusLogin(true))
                  dispatch(
                    setDataUser({
                      ...succ.data?.data_user,
                      showModalVerify:
                        succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
                    }),
                  )
                } else {
                  setShowModalOTP(true)
                  setId(succ.data?.data_user?.id)
                }
              } else {
                showFlashMessageError(succ)
              }
            },
            onError(err) {
              showFlashMessageError(err)
            },
          })
          break
        case enumTypeLogin.GOOGLE:
          mutateGG(DataLocal.auth.params, {
            onSuccess(succ) {
              if (DataUtils.successfully(succ)) {
                DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)
                //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị

                if (
                  succ?.data?.data_user?.unique_id === DataLocal.auth.params.unique_id ||
                  !succ?.data?.data_user?.unique_id
                ) {
                  // if (true) {
                  showFlashMessageSuccess(succ)
                  dispatch(
                    setDataUser({
                      ...succ.data?.data_user,
                      showModalVerify:
                        succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
                    }),
                  )
                  dispatch(StatusLogin(true))
                } else {
                  setShowModalOTP(true)
                  setId(succ.data?.data_user?.id)
                }
              } else {
                showFlashMessageError(succ)
              }
            },
            onError(err) {
              showFlashMessageError(err)
            },
          })
          break
        case enumTypeLogin.APPLE:
          mutateApple(DataLocal.auth.params, {
            onSuccess(succ) {
              if (DataUtils.successfully(succ)) {
                DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)
                //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị

                if (
                  succ?.data?.data_user?.unique_id === DataLocal.auth.params.unique_id ||
                  !succ?.data?.data_user?.unique_id
                ) {
                  // if (true) {
                  showFlashMessageSuccess(succ)
                  dispatch(
                    setDataUser({
                      ...succ.data?.data_user,
                      showModalVerify:
                        succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
                    }),
                  )
                  dispatch(StatusLogin(true))
                } else {
                  setShowModalOTP(true)
                  setId(succ.data?.data_user?.id)
                }
              } else {
                showFlashMessageError(succ)
              }
            },
            onError(err) {
              showFlashMessageError(err)
            },
          })
          break
        default:
          break
      }
    }
  }
  const onBiometrics = () => {
    rnBiometrics
      .simplePrompt({promptMessage: 'Confirm fingerprint'})
      .then(resultObject => {
        const {success} = resultObject

        if (success) {
          onHandleLogin()
          // console.log('successful biometrics provided')
        } else {
          // console.log('user cancelled biometric prompt')
        }
      })
      .catch(() => {
        // console.log('biometrics failed')
      })
  }

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onBiometrics}>
      {biometryName === 'FaceID' ? (
        <AppBlock width={48} height={48} radius={12} background="#386BF6" center middle>
          <IconFaceId />
        </AppBlock>
      ) : (
        <IconTouch />
      )}
      <HandleLoading isVisible={handleLoading} />
      {showModalOTP && !handleLoading ? (
        <ModalInputOTP
          // isVisible={true}
          isVisible={true}
          onClose={onToggleModalOTP}
          id={id}
        />
      ) : null}
    </TouchableOpacity>
  )
}

export default ButtonBiometrics
