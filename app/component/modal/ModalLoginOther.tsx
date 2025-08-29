import {StyleSheet} from 'react-native'
import React, {useEffect, useState} from 'react'
import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {useTranslation} from 'react-i18next'
import ReactNativeModal from 'react-native-modal'
import AppText from '@smileTech/elements/AppText'
import {dataType} from 'app/api/notification/listNotification.type'
import AppButton from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  data: dataType
}
const ModalLoginOther = ({isVisible, onClose, data}: Props) => {
  const {t} = useTranslation()
  const [showOTP, setShowOTP] = useState(false)
  const onShowOTP = () => {
    setShowOTP(true)
  }
  useEffect(() => {
    setShowOTP(false)
  }, [data])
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
      {showOTP ? (
        <AppBlock background="white" padding={16} radius={16} center width={360}>
          <AppText size={18} center>
            {t(LanguageType.TitleOTP)}
          </AppText>
          <AppText mt={15} center size={55} bold>
            {data.otp}
          </AppText>
          <AppButton text={t(LanguageType.close)} primary width={328} height={48} mt={16} onPress={onClose} />
        </AppBlock>
      ) : (
        <AppBlock background={light.white} padding={16} radius={16} center width={360}>
          <AppText bold size={25}>
            {data.title}
          </AppText>
          <AppText mt={15} center size={15}>
            {data.content}
          </AppText>
          <AppButton
            text={t(LanguageType.accept)}
            primary
            width={328}
            height={48}
            mt={16}
            onPress={onShowOTP}
          />
          <AppButton
            text={t(LanguageType.reject)}
            primary
            width={328}
            height={48}
            mt={16}
            onPress={onClose}
          />
        </AppBlock>
      )}
    </ReactNativeModal>
  )
}

export default ModalLoginOther

const styles = StyleSheet.create({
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
