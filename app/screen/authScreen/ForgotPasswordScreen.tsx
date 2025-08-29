import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'

import AppBlockAuth from './AppBlockAuth'
import IconBack from 'assets/icon/IconBack'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import IconLogo from 'assets/icon/IconLogo'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import light from '@smileTech/theme/light'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import IconUser from 'assets/icon/IconUser'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {AuthParams} from 'app/navigation/params'
import AppBlock from '@smileTech/elements/AppBlock'
import {useGetOTP} from 'app/api/auth/auth'
import useCheckResp from '@smileTech/utils/CheckResp'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'

const ForgotPasswordScreen = () => {
  const {t} = useTranslation()
  const {bottom, top} = useSafeAreaInsets()
  const {mutate, isLoading} = useGetOTP()
  const {checkResponse} = useCheckResp()
  const navigation = useNavigation<StackNavigationProp<AuthParams>>()

  const [username, setUsername] = useState('')

  const [isFocusEmail, setIsFocusEmail] = useState(false)
  const [isShowFooter, setIsShowFooter] = useState(true)

  const [errorMessage, setErrorMessage] = useState('')

  const showFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(true)
  }
  const hideFooter = () => {
    AppConstant.IS_ANDROID && setIsShowFooter(false)
  }
  const onFocusEmail = () => {
    hideFooter()
    setIsFocusEmail(true)
    // setErrorEmail('')
    setErrorMessage('')
  }
  const onBlurEmail = () => {
    showFooter()
    setIsFocusEmail(false)
    if (username) {
      setErrorMessage(DataUtils.validMail(username) ? '' : t('validEmail'))
    } else {
      setErrorMessage('')
    }
  }
  const onHandleGetOtp = () => {
    mutate(
      {
        email: username,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            if (succ.data.account_status === 1) {
              showFlashMessageSuccess(t(LanguageType.checkGmail))

              navigation.navigate('OTPScreen', {isNewPassword: true, id: succ.data.id, email: username})
            } else {
              showFlashMessageError()
            }
          } else {
            showFlashMessageError(checkResponse(succ))
          }
        },
        onError(err) {
          showFlashMessageError(checkResponse(err))
        },
      },
    )

    // setTimeout(() => {
    //   navigation.navigate('OTPScreen', {isNewPassword: true, email: username})
    // }, 1000)
  }

  const onBack = () => {
    navigation.goBack()
  }
  return (
    <AppBlockAuth flex pt={top}>
      <TouchableOpacity
        style={{paddingVertical: appSize(16), paddingHorizontal: appSize(30)}}
        onPress={onBack}>
        <IconBack />
      </TouchableOpacity>
      <IconLogo style={styles.logoStyle} />
      <AppText size={21} weight="600" color={light.primary4} center>
        {t(LanguageType.forgotPassword)}
      </AppText>
      <AppText mv={16} color={light.primary4} ph={AppConstant.APP_ALIGNMENT_DEFAULT} center>
        {t(LanguageType.detailForgotPassword)}
      </AppText>

      <AppTextInput
        onFocus={onFocusEmail}
        onBlur={onBlurEmail}
        editable={!isLoading}
        label={t(LanguageType.account) as string}
        value={username}
        errorColor={light.danger}
        errorMessage={errorMessage}
        onChangeText={setUsername}
        placeholder={t(LanguageType.inputAccount) as string}
        containerStyle={styles.containerStyle}
        labelStyle={styles.labelStyle}
        inputStyle={isFocusEmail ? styles.inputFocus : styles.inputNoFocus}
        returnKeyType="next"
        textContentType="emailAddress"
        keyboardType="email-address"
        leftIcon={
          <IconUser style={{marginRight: appSize(10)}} stroke={isFocusEmail ? light.primary2 : undefined} />
        }
      />
      {/* {isShowFooter ? ( */}
      <AppBlock
        style={[
          styles.footer,
          {
            bottom: bottom + AppConstant.BOTTOM,
          },
        ]}>
        <AppProcessingButton
          primary
          processing={isLoading}
          onPress={onHandleGetOtp}
          disabled={!username || !!errorMessage}
          text={t(LanguageType.getOtp) as string}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          mb={AppConstant.BOTTOM}
          height={44}
        />
      </AppBlock>
      {/* ) : null} */}
    </AppBlockAuth>
  )
}

export default ForgotPasswordScreen

const styles = StyleSheet.create({
  footer: {
    position: 'absolute',
    zIndex: 1,
    // elevation: 1,
    alignSelf: 'center',
  },
  logoStyle: {
    alignSelf: 'center',
    marginTop: appSize(83),
    marginBottom: appSize(95),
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
