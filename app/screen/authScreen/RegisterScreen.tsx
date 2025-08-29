import React, { useEffect, useRef, useState } from 'react'
import AppBlockAuth from './AppBlockAuth'
import { StyleSheet, TextInput, TouchableOpacity } from 'react-native'
import light from '@smileTech/theme/light'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import AppText from '@smileTech/elements/AppText'
import { LanguageType } from '@smileTech/languages/locales/type'
import { useTranslation } from 'react-i18next'
import AppBlock from '@smileTech/elements/AppBlock'
import IconProcessing from 'assets/icon/IconProcessing'
import IconBack from 'assets/icon/IconBack'
import AppConstant, { appSize } from '@smileTech/config/AppConstant'
import { StackScreenProps } from '@react-navigation/stack'
import { AuthParams } from 'app/navigation/params'
import { AppProcessingButton } from '@smileTech/elements/AppButton'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import IconPhone from 'assets/icon/IconPhone'
import DataUtils from '@smileTech/utils/DataUtils'
import IconCheck from 'assets/icon/IconCheck'
import IconPassword from 'assets/icon/IconPassword'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import IconMail from 'assets/icon/IconMail'
import { useRegister } from 'app/api/auth/auth'
import { showFlashMessageError, showFlashMessageSuccess } from '@smileTech/helpers/messageHelper'
import useCheckResp from '@smileTech/utils/CheckResp'
import { RootState } from 'app/redux/store'
import { useSelector } from 'react-redux'
import DeviceInfo from 'react-native-device-info'

const RegisterScreen = ({ navigation }: StackScreenProps<AuthParams, 'RegisterScreen'>) => {
  const { top, bottom } = useSafeAreaInsets()
  const { t } = useTranslation()
  const { mutate, isLoading } = useRegister()
  const { checkResponse } = useCheckResp()

  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [password, setPassword] = useState('')
  const [errorRe, setErrorRe] = useState('')
  const [rePassword, setRePassword] = useState('')
  const [email, setEmail] = useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [device_name, setDevice_name] = useState('')
  const [unique_id, setUnique_id] = useState('')

  const [isFocusPhone, setIsFocusPhone] = useState(false)
  const [isFocusPassword, setIsFocusPassword] = useState(false)
  const [isFocusRePassword, setIsFocusRePassword] = useState(false)
  const [isShowFooter, setIsShowFooter] = useState(true)
  const [validateLength, setValidateLength] = useState(false)
  const [validateUpperCase, setValidateUpperCase] = useState(false)
  const [validateNumber, setValidateNumber] = useState(false)
  const [isFocusEmail, setIsFocusEmail] = useState(false)
  const { tokenDevice } = useSelector((state: RootState) => state.userInfoSlice)

  const focusEmail = useRef<TextInput>()
  const focusPassword = useRef<TextInput>()
  const focusRePassword = useRef<TextInput>()

  const validPhone = t('validPhone')
  const validEmail = t('validEmail')
  const validRePass = t('validRePassword')

  const disabled =
    !password ||
    !rePassword ||
    !validateLength ||
    !validateUpperCase ||
    !validateNumber ||
    !!errorRe ||
    !!errorEmail ||
    !!error
  const editable = isLoading
  const showSuggest = !validateLength || !validateUpperCase || !validateNumber

  const showFooter = () => {
    setIsShowFooter(true)
  }
  const hideFooter = () => {
    setIsShowFooter(false)
  }
  const onFocusPhone = () => {
    hideFooter()
    setIsFocusPhone(!isFocusPhone)
    setError('')
  }

  const onBlurPhone = () => {
    showFooter()
    setIsFocusPhone(false)
    if (!DataUtils.validPhone(phone)) {
      setError(validPhone)
    } else {
      setError('')
    }
  }

  const onFocusEmail = () => {
    hideFooter()
    setIsFocusEmail(!isFocusEmail)
    setErrorEmail('')
  }
  const onBlurEmail = () => {
    showFooter()
    setIsFocusEmail(false)
    if (!DataUtils.validMail(email)) {
      setErrorEmail(validEmail)
    }
  }

  const onFocusPassword = () => {
    hideFooter()
    setIsFocusPassword(true)
    // setError('')
  }
  const onBlurPassword = () => {
    showFooter()
    setIsFocusPassword(false)
    onBlurRePassword()
    // if (!DataUtils.validPassword(password)) {
    //   setError(validPass)
    // } else {
    //   setError('')
    // }
  }
  const onFocusRePassword = () => {
    hideFooter()
    setIsFocusRePassword(true)
    setErrorRe('')
  }
  const onBlurRePassword = () => {
    showFooter()
    setIsFocusRePassword(false)
    if (password !== rePassword) {
      setErrorRe(validRePass)
    } else {
      setErrorRe('')
    }
  }
  const onHandleGetOtp = () => {
    mutate(
      {
        email,
        password,
        phone,
        token_device: tokenDevice,
        unique_id,
        device_name,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(checkResponse(succ))
            navigation.navigate('OTPScreen', {
              textDetail: t(LanguageType.inputOtpPhone),
              id: succ.data?.id,
              password,
              phone,
              email,
            })
          } else {
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      },
    )
    if (AppConstant.IS_ANDROID) {
      if (!DataUtils.validPhone(phone)) {
        setError(validPhone)
      } else {
        setError('')
      }
    }
  }
  const onBack = () => {
    navigation.goBack()
  }

  useEffect(() => {
    if (password) {
      if (password.length < 6) {
        setValidateLength(false)
      } else {
        setValidateLength(true)
      }
      if (DataUtils.hasUpperCase(password)) {
        setValidateUpperCase(true)
      } else {
        setValidateUpperCase(false)
      }
      if (DataUtils.hasNumber(password)) {
        setValidateNumber(true)
      } else {
        setValidateNumber(false)
      }
    } else {
      setValidateLength(false)
      setValidateUpperCase(false)
      setValidateNumber(false)
    }
  }, [password])

  useEffect(() => {
    DeviceInfo.getUniqueId().then(r => setUnique_id(r))
    // DeviceInfo.getDeviceName().then(r => (device.current.deviceName = r))
    setDevice_name(DeviceInfo.getModel())
  }, [])
  return (
    <AppBlockAuth flex space="between">
      <AppBlock row space="between" center style={styles.topIcon} pt={top}>
        <TouchableOpacity style={styles.iconBackStyle} onPress={onBack}>
          <IconBack />
        </TouchableOpacity>
        <IconProcessing />
        <AppBlock style={styles.iconBackStyle} />
      </AppBlock>
      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        contentContainerStyle={styles.root}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        extraHeight={AppConstant.IS_IOS ? appSize(10) : appSize(120)}>
        <AppBlock flex />
        <AppBlock flex center width={AppConstant.WIDTH_MARGIN_HORIZONTAL} pb={100}>
          <AppText color={light.primary4} size={21} weight="600">
            {t(LanguageType.register)}
          </AppText>
          <AppText color={light.primary4} mb={16} mt={12}>
            {AppConstant.IS_ANDROID ? t(LanguageType.inputPhone) : t(LanguageType.inputDesIOS)}
          </AppText>
          {AppConstant.IS_ANDROID && (
            <AppTextInput
              onFocus={onFocusPhone}
              onBlur={onBlurPhone}
              editable={!editable}
              blurOnSubmit={false}
              // secureTextEntry
              // required
              textContentType="telephoneNumber"
              keyboardType="number-pad"
              label={t(LanguageType.phoneNumber) as string}
              value={phone}
              onChangeText={setPhone}
              placeholder={t(LanguageType.yourPhone) as string}
              returnKeyType="next"
              errorMessage={error}
              errorColor={light.danger}
              labelStyle={styles.labelStyle}
              containerStyle={styles.containerStyle}
              inputStyle={isFocusPhone ? styles.inputFocus : styles.inputNoFocus}
              onSubmitEditing={() => focusEmail.current?.focus()}
              leftIcon={
                <IconPhone
                  style={{ marginRight: appSize(10) }}
                  fill={isFocusPhone ? light.primary2 : undefined}
                />
              }
            />
          )}

          <AppTextInput
            onFocus={onFocusEmail}
            onBlur={onBlurEmail}
            editable={!editable}
            refName={focusEmail}
            blurOnSubmit={false}
            // secureTextEntry
            // required
            keyboardType="email-address"
            textContentType="emailAddress"
            label={t(LanguageType.email) as string}
            value={email}
            onChangeText={setEmail}
            placeholder={t(LanguageType.yourEmail) as string}
            returnKeyType="next"
            errorMessage={errorEmail}
            errorColor={light.danger}
            labelStyle={styles.labelStyle}
            containerStyle={styles.containerStyle}
            inputStyle={isFocusEmail ? styles.inputFocus : styles.inputNoFocus}
            onSubmitEditing={() => focusPassword.current?.focus()}
            leftIcon={
              <IconMail
                style={{ marginRight: appSize(10) }}
                stroke={isFocusEmail ? light.primary2 : undefined}
              />
            }
          />
          <AppTextInput
            onFocus={onFocusPassword}
            onBlur={onBlurPassword}
            editable={!editable}
            secureTextEntry={true}
            blurOnSubmit={false}
            // keyboardType="visible-password"
            refName={focusPassword}
            // required
            label={t('password') as string}
            value={password}
            onChangeText={setPassword}
            placeholder={t(LanguageType.inputPassword) as string}
            returnKeyType="next"
            labelStyle={styles.labelStyle}
            containerStyle={styles.containerStyle}
            inputStyle={isFocusPassword ? styles.inputFocus : styles.inputNoFocus}
            onSubmitEditing={() => focusRePassword.current?.focus()}
            leftIcon={
              <IconPassword
                style={{ marginRight: appSize(10) }}
                stroke={isFocusPassword ? light.primary2 : undefined}
              />
            }
          />
          {showSuggest && (
            <AppBlock width={AppConstant.WIDTH_MARGIN_HORIZONTAL}>
              <AppBlock row center mb={9}>
                <IconCheck stroke={validateLength ? undefined : light.borderInput} />
                <AppText ml={12}>{t(LanguageType.minPassword)}</AppText>
              </AppBlock>
              <AppBlock row center mb={9}>
                <IconCheck stroke={validateUpperCase ? undefined : light.borderInput} />
                <AppText ml={12}>{t(LanguageType.validatePassword2)}</AppText>
              </AppBlock>
              <AppBlock row center mb={9}>
                <IconCheck stroke={validateNumber ? undefined : light.borderInput} />
                <AppText ml={12}>{t(LanguageType.validatePassword3)}</AppText>
              </AppBlock>
            </AppBlock>
          )}
          <AppTextInput
            onFocus={onFocusRePassword}
            onBlur={onBlurRePassword}
            editable={!editable}
            secureTextEntry={true}
            // keyboardType="visible-password"
            refName={focusRePassword}
            // required
            label={t(LanguageType.confirmPassword) as string}
            value={rePassword}
            onChangeText={setRePassword}
            placeholder={t(LanguageType.inputPassword) as string}
            returnKeyType="done"
            errorMessage={errorRe}
            errorColor={light.danger}
            labelStyle={styles.labelStyle}
            containerStyle={styles.containerStyle}
            inputStyle={isFocusRePassword ? styles.inputFocus : styles.inputNoFocus}
            leftIcon={
              <IconPassword
                style={{ marginRight: appSize(10) }}
                stroke={isFocusRePassword ? light.primary2 : undefined}
              />
            }
          />
        </AppBlock>
        {!isShowFooter && <AppBlock height={44} />}
      </KeyboardAwareScrollView>
      {isShowFooter ? (
        <AppProcessingButton
          primary
          processing={isLoading}
          onPress={onHandleGetOtp}
          disabled={disabled}
          text={t(LanguageType.getOtp) as string}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          mb={AppConstant.BOTTOM + bottom}
          height={44}
        />
      ) : null}
    </AppBlockAuth>
  )
}

export default RegisterScreen

const styles = StyleSheet.create({
  topIcon: {
    // position: 'absolute',
    // width: '100%',
  },
  iconBackStyle: {
    height: appSize(72),
    width: appSize(56),
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerStyle: { marginBottom: appSize(12) },
  labelStyle: {
    fontSize: 14,
    color: light.textLabel,
  },
  root: {
    flexGrow: 1,
    alignItems: 'center',
    // backgroundColor: 'red',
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
})
