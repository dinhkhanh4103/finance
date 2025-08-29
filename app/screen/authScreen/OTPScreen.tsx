import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import AppBlockAuth from './AppBlockAuth'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import IconBack from 'assets/icon/IconBack'
import IconProcessing from 'assets/icon/IconProcessing'
import {useTranslation} from 'react-i18next'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {StackScreenProps} from '@react-navigation/stack'
import {AuthParams} from 'app/navigation/params'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {useCheckOTP, useGetOTP} from 'app/api/auth/auth'
import useCheckResp from '@smileTech/utils/CheckResp'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'
import {AppOTP} from '@smileTech/elements/AppOTP'
import {RootState} from 'app/redux/store'
import DeviceInfo from 'react-native-device-info'
import {useSelector} from 'react-redux'

const OTPScreen = ({navigation, route}: StackScreenProps<AuthParams, 'OTPScreen'>) => {
  const {t} = useTranslation()
  const {tokenDevice} = useSelector((state: RootState) => state.userInfoSlice)

  const [device_name, setDevice_name] = useState('')
  const [unique_id, setUnique_id] = useState('')
  const {top, bottom} = useSafeAreaInsets()
  const {checkResponse} = useCheckResp()
  const {mutate, isLoading} = useCheckOTP()
  const {mutate: mutateGetOTP} = useGetOTP()

  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(15)
  const reSend = minutes === 0 && seconds === 0

  const textDetail = route.params?.textDetail || t(LanguageType.inputOtpForgot)
  const isNewPassword = route.params?.isNewPassword
  const id = route.params?.id
  const email = route.params?.email
  const password = route.params?.password
  const phone = route.params?.phone
  const [otpValue, setOTPValue] = useState(Array(6).fill('')) // Khởi tạo mảng rỗng với độ dài 6
  const disabled = otpValue.includes('')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleOTPChange = (newOTPValue: any) => {
    setOTPValue(newOTPValue)
  }
  const onBack = () => {
    navigation.goBack()
  }
  const resendOTP = () => {
    setMinutes(0)
    setSeconds(15)
    if (!isNewPassword) {
      mutateGetOTP(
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
            } else {
              showFlashMessageError(checkResponse(succ))
            }
          },
          onError(err) {
            showFlashMessageError(checkResponse(err))
          },
        },
      )
    } else {
      mutateGetOTP(
        {
          email,
        },
        {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              if (succ.data.account_status === 1) {
                showFlashMessageSuccess(t(LanguageType.checkGmail))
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
    }
  }
  const onNavigate = () => {
    const formattedOTP = otpValue.join('')
    mutate(
      {
        otp: formattedOTP,
        id,
        email,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(checkResponse(succ))
            if (!isNewPassword) {
              if (id) {
                navigation.replace('InputInfoScreen', {id})
              }
            } else {
              navigation.replace('NewPasswordScreen', {otp: formattedOTP})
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
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1)
      }

      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval)
        } else {
          setSeconds(59)
          setMinutes(minutes - 1)
        }
      }
    }, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [minutes, seconds])

  useEffect(() => {
    DeviceInfo.getUniqueId().then(r => setUnique_id(r))
    // DeviceInfo.getDeviceName().then(r => (device.current.deviceName = r))
    setDevice_name(DeviceInfo.getModel())
  }, [])

  return (
    <AppBlockAuth flex space="between">
      <AppBlock row space="between" center style={[styles.topIcon, {top: top}]}>
        <TouchableOpacity style={styles.iconBackStyle} onPress={onBack}>
          <IconBack />
        </TouchableOpacity>
        <IconProcessing id="2" />
        <AppBlock style={styles.iconBackStyle} />
      </AppBlock>
      <AppBlock />
      <AppBlock center>
        <AppText size={21} weight="600" color={light.primary4}>
          {t(LanguageType.inputOtp)}
        </AppText>
        <AppText color={light.primary4} mt={12} mb={24} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          {textDetail}
        </AppText>

        <AppOTP value={otpValue} onChange={handleOTPChange} length={6} disabled={false} />

        <AppBlock mt={12} width={360} row right>
          <TouchableOpacity style={styles.button} disabled={!reSend} onPress={resendOTP}>
            <AppText primary>{t('reSendOTP')} </AppText>
            {!reSend ? (
              <AppText primary>
                ({minutes}:{seconds})
              </AppText>
            ) : null}
          </TouchableOpacity>
        </AppBlock>
      </AppBlock>
      <AppProcessingButton
        primary
        processing={isLoading}
        onPress={onNavigate}
        disabled={disabled}
        text={t(LanguageType.confirm) as string}
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        mb={AppConstant.BOTTOM + bottom || 10}
        height={44}
      />
    </AppBlockAuth>
  )
}

export default OTPScreen

const styles = StyleSheet.create({
  iconBackStyle: {
    height: appSize(72),
    width: appSize(56),
    justifyContent: 'center',
    alignItems: 'center',
  },
  topIcon: {
    position: 'absolute',
    width: '100%',
  },
  button: {
    flexDirection: 'row',
  },
})
