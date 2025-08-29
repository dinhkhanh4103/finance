import React, {useEffect, useRef, useState} from 'react'
import {StyleSheet, TextInput, TouchableOpacity} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import AppHeader from 'app/component/header/AppHeader'
import ModalConfirmBankFail from 'app/component/modal/ModalConfirmBankFail'
import {AuthParams} from 'app/navigation/params'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const BankOTPScreen = ({navigation, route}: StackScreenProps<AuthParams, 'BankOTPScreen'>) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(15)
  const [inputCode, setInputCode] = useState('')
  const [showFailModal, setShowFailModal] = useState(false)
  const inputRef = useRef<TextInput>()
  const reSend = minutes === 0 && seconds === 0

  const textDetail = route.params?.textDetail || t(LanguageType.inputOtpForgot as never)
  const disabled = inputCode?.length !== 6

  const toggleShowFailModal = () => {
    setShowFailModal(!showFailModal)
  }

  const resendOTP = () => {
    setMinutes(0)
    setSeconds(15)
  }
  const onNavigate = () => {
    const success = true

    if (success) {
      navigation.navigate('BankLinkSuccessScreen')
      return
    }
    toggleShowFailModal()
  }

  const onFocusCodeInput = () => {
    inputRef.current?.focus()
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1)
        return
      }

      if (minutes === 0) {
        clearInterval(interval)
      } else {
        setSeconds(59)
        setMinutes(minutes - 1)
      }
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [minutes, seconds])

  useEffect(() => {
    const numberPattern = /\d+/g

    setInputCode(prevState => prevState?.match(numberPattern)?.join(''))
  }, [inputCode])

  return (
    <AppBlock flex space="between" background={light.white}>
      <AppHeader title={t(LanguageType.inputOtp as never) as string} />
      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollView}>
        <AppText size={21} weight="600" color={light.primary4}>
          {t(LanguageType.inputOtp as never)}
        </AppText>
        <AppText color={light.primary4} mt={12} mb={24} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          {textDetail}
        </AppText>

        <AppBlock style={styles.container}>
          <AppBlock style={styles.inputWrapper}>
            <TextInput
              value={inputCode}
              onChangeText={setInputCode}
              keyboardType={'numeric'}
              maxLength={6}
              ref={inputRef}
              autoComplete={'sms-otp'}
            />
          </AppBlock>
          <AppBlock background={light.white}>
            <TouchableOpacity onPress={onFocusCodeInput}>
              <AppBlock row ml={12}>
                {[0, 1, 2, 3, 4, 5].map(index => (
                  <AppBlock key={index} style={styles.codeItem} mr={12}>
                    <AppText color={light.primary_4} size={18} weight={'600'}>
                      {inputCode?.charAt(index) || ''}
                    </AppText>
                  </AppBlock>
                ))}
              </AppBlock>
            </TouchableOpacity>
          </AppBlock>
        </AppBlock>

        <AppBlock mt={12} width={360} row right>
          <TouchableOpacity style={styles.button} disabled={!reSend} onPress={resendOTP}>
            <AppText primary>{t('reSendOTP' as never)} </AppText>
            {!reSend ? (
              <AppText primary>
                ({minutes}:{seconds})
              </AppText>
            ) : null}
          </TouchableOpacity>
        </AppBlock>
      </KeyboardAwareScrollView>
      <AppProcessingButton
        primary
        // processing={isLoading}
        onPress={onNavigate}
        disabled={disabled}
        text={t(LanguageType.confirm as never) as string}
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        mb={AppConstant.BOTTOM + bottom}
        height={44}
      />

      <ModalConfirmBankFail isVisible={showFailModal} onClose={toggleShowFailModal} />
    </AppBlock>
  )
}

export default BankOTPScreen

const styles = StyleSheet.create({
  container: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
  },
  button: {
    flexDirection: 'row',
  },
  codeItem: {
    backgroundColor: light.white,
    borderRadius: appSize(8),
    borderWidth: 1,
    borderColor: light.borderInput,
    width: appSize(48),
    height: appSize(48),
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputWrapper: {
    position: 'absolute',
    zIndex: -1,
  },
})
