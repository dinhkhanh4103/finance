import {StyleSheet, TextInput, TouchableOpacity} from 'react-native'
import React, {useEffect, useRef, useState} from 'react'
import AppText from '@smileTech/elements/AppText'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton, {AppProcessingButton} from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import IconBack from 'assets/icon/IconBack'
import {useTranslation} from 'react-i18next'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import AppBlockAuth from './AppBlockAuth'
import {StackScreenProps} from '@react-navigation/stack'
import {AuthParams} from 'app/navigation/params'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import DataUtils from '@smileTech/utils/DataUtils'
import IconCheck from 'assets/icon/IconCheck'
import IconPassword from 'assets/icon/IconPassword'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import Successfully from 'app/animated/Successfully'
import {useForgetPassword} from 'app/api/auth/auth'
import useCheckResp from '@smileTech/utils/CheckResp'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'

const NewPasswordScreen = ({navigation, route}: StackScreenProps<AuthParams, 'NewPasswordScreen'>) => {
  const {top, bottom} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {checkResponse} = useCheckResp()
  const {mutate, isLoading} = useForgetPassword()
  const {otp} = route.params
  const [errorRe, setErrorRe] = useState('')
  const [password, setPassword] = useState('')
  const [rePassword, setRePassword] = useState('')

  const [isFocusPassword, setIsFocusPassword] = useState(false)
  const [isFocusRePassword, setIsFocusRePassword] = useState(false)
  const [isShowFooter, setIsShowFooter] = useState(true)
  const [validateLength, setValidateLength] = useState(false)
  const [validateUpperCase, setValidateUpperCase] = useState(false)
  const [validateNumber, setValidateNumber] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const focusRePassword = useRef<TextInput>()

  const validRePass = t('validRePassword')

  const disabled =
    !password || !rePassword || !validateLength || !validateUpperCase || !validateNumber || !!errorRe
  const showSuggest = !validateLength || !validateUpperCase || !validateNumber

  const onBack = () => {
    navigation.goBack()
  }

  const showFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(true)
  }
  const hideFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(false)
  }
  const onNavigate = () => {
    mutate(
      {
        otp,
        password,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(checkResponse(succ))
            setIsSuccess(true)
          } else {
            showFlashMessageError(checkResponse(succ))
          }
        },
        onError(err) {
          showFlashMessageError(checkResponse(err))
        },
      },
    )
  }

  const onFocusPassword = () => {
    hideFooter()
    setIsFocusPassword(true)
    // setError('')
  }
  const onBlurPassword = () => {
    setIsFocusPassword(false)
    // if (!DataUtils.validPassword(password)) {
    //   setError(validPass)
    // } else {
    //   setError('')
    // }
    onBlurRePassword()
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
  const onLogin = () => {
    navigation.navigate('LoginScreen')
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

  if (isSuccess) {
    return (
      <AppBlockAuth flex space="between">
        <AppBlock />
        <AppBlock center>
          <AppText size={21} weight="600" color={light.primary4}>
            {t(LanguageType.changePasswordSuccessfully)}
          </AppText>
          <Successfully />
          <AppText color={light.primary4} weight="500" ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
            {t(LanguageType.detailChangePasswordSuccessfully)}
          </AppText>
        </AppBlock>
        <AppButton
          primary
          onPress={onLogin}
          text={t(LanguageType.LoginNow) as string}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          mb={AppConstant.BOTTOM + bottom}
          height={44}
        />
      </AppBlockAuth>
    )
  }
  return (
    <AppBlockAuth flex space="between" pt={top}>
      <TouchableOpacity
        style={{paddingVertical: appSize(16), paddingHorizontal: appSize(30)}}
        onPress={onBack}>
        <IconBack />
      </TouchableOpacity>
      <AppBlock flex>
        <KeyboardAwareScrollView
          contentContainerStyle={styles.root}
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <AppText size={21} weight="600" color={light.primary4}>
            {t(LanguageType.newPassword)}
          </AppText>
          <AppText color={light.primary4} mt={12} mb={24}>
            {t(LanguageType.detailNewPassword)}
          </AppText>

          <AppTextInput
            onFocus={onFocusPassword}
            onBlur={onBlurPassword}
            editable={!isLoading}
            secureTextEntry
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
                style={{marginRight: appSize(10)}}
                stroke={isFocusPassword ? light.primary2 : undefined}
              />
            }
          />
          {showSuggest ? (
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
          ) : null}
          <AppTextInput
            onFocus={onFocusRePassword}
            onBlur={onBlurRePassword}
            editable={!isLoading}
            secureTextEntry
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
                style={{marginRight: appSize(10)}}
                stroke={isFocusRePassword ? light.primary2 : undefined}
              />
            }
          />
        </KeyboardAwareScrollView>
      </AppBlock>
      {isShowFooter ? (
        <AppProcessingButton
          primary
          processing={isLoading}
          onPress={onNavigate}
          disabled={disabled}
          text={t(LanguageType.confirm) as string}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          mb={AppConstant.BOTTOM + bottom}
          height={44}
        />
      ) : null}
    </AppBlockAuth>
  )
}

export default NewPasswordScreen

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
})
