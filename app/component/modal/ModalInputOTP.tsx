import {StyleSheet} from 'react-native'
import React, {useState} from 'react'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {useTranslation} from 'react-i18next'
import ReactNativeModal from 'react-native-modal'
import AppText from '@smileTech/elements/AppText'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {AppOTP} from '@smileTech/elements/AppOTP'
import {useVerifyOTPLogin} from 'app/api/auth/auth'
import DataUtils from '@smileTech/utils/DataUtils'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'

type Props = {
  isVisible: boolean
  onClose: () => void
  onHandleSuccess?: () => void
  id: number
}
const ModalInputOTP = ({isVisible, id, onClose, onHandleSuccess}: Props) => {
  const {t} = useTranslation()
  const {mutate, isLoading} = useVerifyOTPLogin()

  const [otpValue, setOTPValue] = useState(Array(6).fill('')) // Khởi tạo mảng rỗng với độ dài 6
  // const [otpValue, setOTPValue] = useState(Array(6).fill('')) // Khởi tạo mảng rỗng với độ dài 6
  const disabled = otpValue.includes('')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleOTPChange = (newOTPValue: any) => {
    setOTPValue(newOTPValue)
  }
  const onPress = () => {
    if (id) {
      mutate(
        {id, otp: otpValue.join('')},
        {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              showFlashMessageSuccess(succ)
              onHandleSuccess && onHandleSuccess()
            } else {
              showFlashMessageError(succ)
              setOTPValue(Array(6).fill(''))
            }
          },
          onError(err) {
            showFlashMessageError(err)
            setOTPValue(Array(6).fill(''))
          },
        },
      )
    }
  }
  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="fadeIn"
      animationOut="fadeOut"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT + 100}
      backdropOpacity={0.4}
      style={styles.container}>
      <AppBlock background={light.white} padding={16} radius={16} center width={360}>
        <AppText bold size={25}>
          {t(LanguageType.confirm)}
        </AppText>
        <AppText mt={15} center size={15}>
          {t(LanguageType.detailWarningAuth)}
        </AppText>
        <AppOTP
          inputStyle={styles.input}
          value={otpValue}
          onChange={handleOTPChange}
          length={6}
          disabled={false}
          container={styles.w328}
        />

        <AppProcessingButton
          processing={isLoading}
          disabled={disabled}
          text={t(LanguageType.Verify)}
          onPress={onPress}
          primary
          width={328}
          height={48}
          mt={16}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalInputOTP

const styles = StyleSheet.create({
  w328: {
    width: appSize(328),
  },
  input: {
    marginTop: appSize(12),
    marginHorizontal: 0,
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
