import React, {useEffect, useRef, useState} from 'react'
import AppBlockAuth from './AppBlockAuth'
import {StyleSheet, TextInput, TouchableOpacity} from 'react-native'
import AppText from '@smileTech/elements/AppText'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import DataLocal from '@smileTech/data/DataLocal'
import DataUtils from '@smileTech/utils/DataUtils'
import AppButton from '@smileTech/elements/AppButton'
import IconUser from 'assets/icon/IconUser'
import IconPassword from 'assets/icon/IconPassword'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {StackScreenProps} from '@react-navigation/stack'
import {AuthParams} from 'app/navigation/params'
import {useLogin} from 'app/api/auth/auth'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {StatusLogin} from 'app/redux/loginSlice'
import {useDispatch, useSelector} from 'react-redux'
import HandleLoading from 'app/component/modal/HandleLoading'
import {setDataUser} from 'app/redux/userInfoSlice'
import Social from './component/Social'
import ButtonBiometrics from './component/ButtonBiometrics'
import {enumIs_authenticated, enumTypeLogin} from 'app/type'
import DeviceInfo from 'react-native-device-info'
import {ResponseLogin} from 'app/api/auth/auth.type'
import {RootState} from 'app/redux/store'
import useCheckResp from '@smileTech/utils/CheckResp'
import AppImage from '@smileTech/elements/AppImage'

// import {DeviceInfoModule} from 'NativeModules'

// Lấy Device ID
// const deviceId = DeviceInfo.getUniqueId()
// console.log('Device ID:', deviceId)
// if (AppConstant.IS_ANDROID) {
//   DeviceInfoModule.getAndroidID(androidId => {
//     console.log('Android ID:', androidId)
//   })
// }
const LoginScreen = ({navigation}: StackScreenProps<AuthParams, 'LoginScreen'>) => {
  const {checkResponse} = useCheckResp()
  const {t} = useTranslation()
  const {bottom, top} = useSafeAreaInsets()
  const {mutate, isLoading} = useLogin()
  const dispatch = useDispatch()
  const {tokenDevice} = useSelector((state: RootState) => state.userInfoSlice)
  // const dev = __DEV__ ? {username: 'vuphuong@smiletech.vn', password: 'Test12'} : {username: '', password: ''}
  // const dev = {username: 'vuphuong@smiletech.vn', password: 'Test12'}
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [device_name, setDevice_name] = useState('')
  const [unique_id, setUnique_id] = useState('')

  const [error, setError] = useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [response, setResponse] = useState<ResponseLogin>({} as ResponseLogin)

  const [isFocusEmail, setIsFocusEmail] = useState(false)
  const [isFocusPassword, setIsFocusPassword] = useState(false)
  const [isShowFooter, setIsShowFooter] = useState(true)
  const [showModalOTP, setShowModalOTP] = useState(false)
  // const [isRemember, setIsRemember] = useState(true)
  const focusPassword = useRef<TextInput>()

  const validEmail = t('validEmail')
  const validPass = t('validPassword')
  const isShow = DataLocal.isBiometrics && DataLocal.auth.params

  const onToggleModalOTP = () => setShowModalOTP(false)
  const showFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(true)
  }
  const hideFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(false)
  }
  const onFocusEmail = () => {
    hideFooter()
    setIsFocusEmail(true)
    setErrorEmail('')
  }
  const onBlurEmail = () => {
    showFooter()
    setIsFocusEmail(false)
    if (!DataUtils.validMail(username)) {
      setErrorEmail(validEmail)
    }
  }
  const onFocusPassword = () => {
    setIsFocusPassword(true)
    setError('')
  }
  const onBlurPassword = () => {
    showFooter()
    setIsFocusPassword(false)
    if (!DataUtils.validPassword(password)) {
      setError(validPass)
    } else {
      setError('')
    }
  }
  const paramLogin = {
    user_name: username.toLowerCase(),
    password: password,
    token_device: tokenDevice,
    unique_id,
    device_name,
  }
  const onHandleSuccess = () => {
    DataLocal.saveAuth(paramLogin, enumTypeLogin.EMAIL)
    DataLocal.saveIsShowIntro(false)
    showFlashMessageSuccess(response)
    dispatch(StatusLogin(true))
    dispatch(
      setDataUser({
        ...response?.data?.data_user,
        showModalVerify: response.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
      }),
    )
  }

  const onHandleLogin = () => {
    if (username && password && device_name && unique_id) {
      // console.log('Body login:', paramLogin)
      mutate(paramLogin, {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            DataLocal.saveToken(succ.data.access_token, succ.data.refresh_token)

            // if (true) {
            //todo: chú ý ở đây, cái này để giữ đăng nhập trên 1 thiết bị
            // if (succ?.data?.data_user?.unique_id === unique_id || !succ?.data?.data_user?.unique_id) {

            DataLocal.saveAuth(paramLogin, enumTypeLogin.EMAIL)
            DataLocal.saveIsShowIntro(false)
            showFlashMessageSuccess(succ)
            dispatch(StatusLogin(true))
            dispatch(
              setDataUser({
                ...succ.data?.data_user,
                showModalVerify: succ.data?.data_user?.is_authenticated === enumIs_authenticated.UNVALIDATE,
              }),
            )
            // DataLocal.saveBiometrics(false)
            // } else {
            //   console.log('chay vao else')
            //   setResponse(succ)
            //   setTimeout(() => {
            //     setShowModalOTP(true)
            //   }, 800)
            // }
          } else {
            showFlashMessageError(checkResponse(succ))
          }
        },
        onError(err) {
          showFlashMessageError(checkResponse(err))
        },
      })
    }
  }

  const onNavigateRegister = () => {
    navigation.navigate('RegisterScreen')
  }
  const onForgot = () => {
    navigation.navigate('ForgotPasswordScreen')
  }
  useEffect(() => {
    DeviceInfo.getUniqueId().then(r => setUnique_id(r))
    // DeviceInfo.getDeviceName().then(r => (device.current.deviceName = r))
    setDevice_name(DeviceInfo.getModel())
  }, [])

  return (
    <AppBlockAuth background="white">
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        // enableAutomaticScroll={AppConstant.IS_IOS}
        // extraHeight={AppConstant.IS_IOS ? appSize(60) : appSize(120)}
        // extraScrollHeight={130}
        // onKeyboardWillShow={hideFooter}  đéo hiểu sao cái này nó ko nhận, mà dùng did thì nó giựt
        // onKeyboardWillHide={showFooter}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.root, {paddingTop: top}]}
        showsVerticalScrollIndicator={false}>
        <AppImage
          width={250}
          style={{top: appSize(50)}}
          source={require('../../../assets/image/logoApp.png')}
        />
        <AppText mt={95} size={21} weight="600" center mb={32}>
          {t(LanguageType.login)}
        </AppText>

        <AppTextInput
          onFocus={onFocusEmail}
          onBlur={onBlurEmail}
          editable={!isLoading}
          label={t(LanguageType.account) as string}
          value={username}
          errorMessage={errorEmail}
          errorColor={light.danger}
          onChangeText={setUsername}
          placeholder={t(LanguageType.inputAccount) as string}
          containerStyle={styles.containerStyle}
          labelStyle={styles.labelStyle}
          inputStyle={isFocusEmail ? styles.inputFocus : styles.inputNoFocus}
          onSubmitEditing={() => focusPassword.current?.focus()}
          returnKeyType="next"
          textContentType="emailAddress"
          leftIcon={
            <IconUser style={{marginRight: appSize(10)}} stroke={isFocusEmail ? light.primary2 : undefined} />
          }
        />

        <AppTextInput
          onFocus={onFocusPassword}
          onBlur={onBlurPassword}
          editable={!isLoading}
          secureTextEntry
          refName={focusPassword}
          // required
          label={t('password') as string}
          value={password}
          onChangeText={setPassword}
          placeholder={t(LanguageType.inputPassword) as string}
          returnKeyType="done"
          errorMessage={error}
          errorColor={light.danger}
          labelStyle={styles.labelStyle}
          containerStyle={styles.containerStyle}
          inputStyle={isFocusPassword ? styles.inputFocus : styles.inputNoFocus}
          leftIcon={
            <IconPassword
              style={{marginRight: appSize(10)}}
              stroke={isFocusPassword ? light.primary2 : undefined}
            />
          }
        />

        <AppBlock row center space="between" width={AppConstant.WIDTH_MARGIN_HORIZONTAL}>
          {/* <TouchableOpacity style={styles.button1}>
            <IconNoSelect />
            <AppText ml={8}>{t(LanguageType.rememberPassword)}</AppText>
          </TouchableOpacity> */}
          <AppBlock />
          <TouchableOpacity style={styles.pv8} onPress={onForgot}>
            <AppText ml={8} color={light.primary3}>
              {t(LanguageType.forgotPassword)}
            </AppText>
          </TouchableOpacity>
        </AppBlock>
        {AppConstant.IS_ANDROID && (
          <AppBlock mv={12} row center>
            <AppBlock width={172} border height={1} style={{borderColor: light.primary2}} />
            <AppText weight="500" color={light.black3} mh={8}>
              {t(LanguageType.or)}
            </AppText>
            <AppBlock width={172} border height={1} style={{borderColor: light.primary2}} />
          </AppBlock>
        )}
        <Social />
        {isShowFooter ? (
          <AppBlock
            style={[
              styles.footer,
              {
                bottom: bottom,
              },
            ]}>
            <AppBlock style={styles.signUp}>
              <AppText color={light.textSignUp1}>{t(LanguageType.doNotHaveAnAccount)} </AppText>
              <TouchableOpacity onPress={onNavigateRegister}>
                <AppText color={light.textSignUp}>{t(LanguageType.registerNow)}</AppText>
              </TouchableOpacity>
            </AppBlock>
            <AppBlock row mb={AppConstant.BOTTOM} center>
              <AppButton
                primary
                onPress={onHandleLogin}
                disabled={!username || !password}
                text={t('login') as string}
                width={!isShow ? 404 : 336}
                mr={isShow ? 16 : 0}
                height={44}
                // confirm
                textStyle={styles.textButton}
              />
              {isShow && <ButtonBiometrics />}
            </AppBlock>
          </AppBlock>
        ) : null}
        <HandleLoading isVisible={isLoading || !device_name || !unique_id} />
        {/* {showModalOTP && !isLoading ? (
        <ModalInputOTP
          isVisible={true}
          // isVisible={showModalOTP}
          onClose={onToggleModalOTP}
          onHandleSuccess={onHandleSuccess}
          id={response?.data?.data_user?.id}
        />
      ) : null} */}
      </KeyboardAwareScrollView>
    </AppBlockAuth>
  )
}

export default LoginScreen
const styles = StyleSheet.create({
  pv8: {
    paddingVertical: appSize(8),
  },
  // button1: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   paddingVertical: appSize(8),
  // },
  footer: {
    position: 'absolute',
    zIndex: 1,
    // elevation: 1,
    alignSelf: 'center',
  },
  root: {
    flexGrow: 1,
    alignItems: 'center',
  },
  containerStyle: {marginBottom: appSize(12), paddingHorizontal: AppConstant.APP_ALIGNMENT_DEFAULT},
  labelStyle: {
    fontSize: 14,
    color: light.textLabel,
  },
  inputFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.primary2,
    height: appSize(56),
  },
  inputNoFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    height: appSize(56),
    borderWidth: appSize(1),
    borderColor: light.borderInput,
  },
  textButton: {
    fontSize: 14,
    fontWeight: '700',
  },
  signUp: {
    alignSelf: 'center',
    flexDirection: 'row',
    marginBottom: appSize(12),
  },
})
