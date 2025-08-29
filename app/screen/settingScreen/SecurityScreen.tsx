/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {useState} from 'react'
import {StyleSheet, Switch} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import AppHeader from 'app/component/header/AppHeader'
import IconFaceSecurity from 'assets/icon/IconFaceSecurity'
import IconFingerprint from 'assets/icon/IconFingerprint'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import DataLocal from '@smileTech/data/DataLocal'
import {enumBiometry, enumTypeLogin} from 'app/type'
import {useChangePassword} from 'app/api/auth/auth'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics'

const SecurityScreen = ({navigation}: StackScreenProps<ParamsRootNav, 'SecurityScreen'>) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {mutate, isLoading} = useChangePassword()
  const validPass = t('validPassword' as any) as string

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [reNewPassword, setReNewPassword] = useState('')

  const [currentPasswordError, setCurrentPasswordError] = useState('')
  const [newPasswordError, setNewPasswordError] = useState('')
  const [reNewPasswordError, setReNewPasswordError] = useState('')
  const [nameBiometry, setNameBiometry] = useState<enumBiometry>()

  const [isFocusCurrentPassword, setIsFocusCurrentPassword] = useState(false)
  const [isFocusNewPassword, setIsFocusNewPassword] = useState(false)
  const [isFocusReNewPassword, setIsFocusReNewPassword] = useState(false)
  const [isFingerprintSecurity, setIsFingerprintSecurity] = useState(DataLocal.isBiometrics)
  const rnBiometrics = new ReactNativeBiometrics({allowDeviceCredentials: true})

  const isChangePassword = DataLocal.auth.typeLogin === enumTypeLogin.EMAIL
  const disabled =
    isChangePassword &&
    (!!currentPasswordError ||
      !!newPasswordError ||
      !!reNewPasswordError ||
      !currentPassword ||
      !newPassword ||
      !reNewPassword)

  rnBiometrics.isSensorAvailable().then(resultObject => {
    const {available, biometryType} = resultObject
    if (available && biometryType === BiometryTypes.TouchID) {
      setNameBiometry(enumBiometry.TOUCH_ID)
      // console.log('TouchID is supported')
    } else if (available && biometryType === BiometryTypes.FaceID) {
      setNameBiometry(enumBiometry.FACE_ID)
      // console.log('FaceID is supported')
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      setNameBiometry(enumBiometry.BIOMETRICS)
      // console.log('Biometrics is supported')
    } else {
      // console.log('Biometrics not supported')
    }
  })
  const getBiometry = () => {
    switch (nameBiometry) {
      case enumBiometry.FACE_ID:
        return (
          <AppBlock row center mt={16}>
            <IconFaceSecurity width={24} />
            <AppBlock flex ml={12}>
              <AppText color={light.black_01}>{t(LanguageType.FaceSecurity as any)}</AppText>
            </AppBlock>
            <Switch value={isFingerprintSecurity} onValueChange={toggleFingerprintSecurity} />
          </AppBlock>
        )
      case enumBiometry.TOUCH_ID:
        return (
          <AppBlock row center>
            <IconFingerprint width={24} />
            <AppBlock flex ml={12}>
              <AppText color={light.black_01}>{t(LanguageType.FingerprintSecurity as any)}</AppText>
            </AppBlock>
            <Switch value={isFingerprintSecurity} onValueChange={toggleFingerprintSecurity} />
          </AppBlock>
        )
      case enumBiometry.BIOMETRICS:
        return (
          <AppBlock row center>
            <IconFingerprint width={24} />
            <AppBlock flex ml={12}>
              <AppText color={light.black_01}>{t(LanguageType.BiometricSecurity as any)}</AppText>
            </AppBlock>
            <Switch value={isFingerprintSecurity} onValueChange={toggleFingerprintSecurity} />
          </AppBlock>
        )

      default:
        break
    }
  }
  const onFocusCurrentPassword = () => {
    setIsFocusCurrentPassword(true)
    setCurrentPasswordError('')
  }
  const onFocusNewPassword = () => {
    setIsFocusNewPassword(true)
    setNewPasswordError('')
  }
  const onFocusReNewPassword = () => {
    setIsFocusReNewPassword(true)
    setReNewPasswordError('')
  }

  const onBlurCurrentPassword = () => {
    setIsFocusCurrentPassword(false)
    setCurrentPasswordError(
      currentPassword === DataLocal.auth?.params?.password ? '' : t(LanguageType.validChangePassword),
    )
  }
  const onBlurNewPassword = () => {
    setIsFocusNewPassword(false)
    setNewPasswordError(DataUtils.validPassword(newPassword) ? '' : validPass)
    onBlurReNewPassword()
  }
  const onBlurReNewPassword = () => {
    setIsFocusReNewPassword(false)
    setReNewPasswordError(reNewPassword === newPassword ? '' : t(LanguageType.validRePassword))
  }

  const toggleFingerprintSecurity = () => {
    setIsFingerprintSecurity(prevState => !prevState)
    rnBiometrics
      .simplePrompt({promptMessage: 'Confirm fingerprint'})
      .then(resultObject => {
        const {success} = resultObject
        if (success) {
          // console.log('saveBiometrics: ', isFingerprintSecurity)

          DataLocal.saveBiometrics(!isFingerprintSecurity)
        } else {
          // console.log('user cancelled biometric prompt')
          setIsFingerprintSecurity(prevState => !prevState)
        }
      })
      .catch(() => {
        // console.log('biometrics failed')
      })
      .finally(() => null)
  }

  const onSubmit = () => {
    if (newPassword && currentPassword) {
      mutate(
        {
          password: currentPassword,
          new_password: newPassword,
        },
        {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              showFlashMessageSuccess(succ)
              navigation.goBack()
              DataLocal.saveAuth({...DataLocal.auth?.params, password: newPassword}, enumTypeLogin.EMAIL)
            } else {
              showFlashMessageError(succ)
            }
          },
          onError(err) {
            showFlashMessageError(err)
          },
        },
      )
    }
    //
  }

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.Security as any) as string} />

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollView}>
        {isChangePassword ? (
          <AppBlock>
            <SectionText text={t(LanguageType.ChangePassword as any) as string} />

            <AppTextInput
              onFocus={onFocusCurrentPassword}
              onBlur={onBlurCurrentPassword}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              errorMessage={currentPasswordError}
              errorColor={light.danger}
              secureTextEntry
              inputStyle={isFocusCurrentPassword ? styles.inputFocus : styles.input}
              label={t(LanguageType.CurrentPassword as any) as string}
              labelStyle={styles.labelInput}
              placeholder={t(LanguageType.InputCurrentPassword as any) as string}
            />
            <AppTextInput
              onFocus={onFocusNewPassword}
              onBlur={onBlurNewPassword}
              value={newPassword}
              onChangeText={setNewPassword}
              errorMessage={newPasswordError}
              errorColor={light.danger}
              secureTextEntry
              inputStyle={isFocusNewPassword ? styles.inputFocus : styles.input}
              label={t(LanguageType.NewPassword as any) as string}
              labelStyle={styles.labelInput}
              placeholder={t(LanguageType.InputNewPassword as any) as string}
            />
            <AppTextInput
              onFocus={onFocusReNewPassword}
              onBlur={onBlurReNewPassword}
              value={reNewPassword}
              onChangeText={setReNewPassword}
              errorMessage={reNewPasswordError}
              errorColor={light.danger}
              secureTextEntry
              inputStyle={isFocusReNewPassword ? styles.inputFocus : styles.input}
              label={t(LanguageType.ConfirmNewPassword as any) as string}
              labelStyle={styles.labelInput}
              placeholder={t(LanguageType.InputNewPassword as any) as string}
            />
          </AppBlock>
        ) : null}

        <SectionText text={t(LanguageType.BiometricSecurity as any) as string} />
        {getBiometry()}
      </KeyboardAwareScrollView>
      <AppProcessingButton
        primary
        disabled={disabled}
        width={404}
        text={t(LanguageType.SaveChange as any) as string}
        textStyle={styles.submitText}
        height={44}
        onPress={onSubmit}
        mb={AppConstant.BOTTOM + bottom}
        processing={isLoading}
      />
    </AppBlock>
  )
}

const SectionText = ({text}: {text: string}) => (
  <AppText mt={16} mb={12} size={16} weight={'600'} color={light.primary_4}>
    {text}
  </AppText>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  scrollView: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  input: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    height: appSize(56),
    borderWidth: appSize(1),
    borderColor: light.borderInput,
  },
  inputFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.primary2,
    height: appSize(56),
  },
  labelInput: {
    fontSize: 15,
    color: light.primary_4,
    marginTop: appSize(16),
  },
  submitText: {
    fontWeight: '500',
  },
})

export default SecurityScreen
