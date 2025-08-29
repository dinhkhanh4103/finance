import {StyleSheet} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {useTranslation} from 'react-i18next'
import ReactNativeModal from 'react-native-modal'
import AppConstant from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppButton from '@smileTech/elements/AppButton'

type Props = {
  isVisible: boolean
  onClose: () => void
  onBought: () => void
  onInstallment: () => void
  onChangeStatus?: () => void
}
const ModalSelectTypeBuy = ({isVisible, onClose, onBought, onInstallment, onChangeStatus}: Props) => {
  const {t} = useTranslation()
  const handleBought = () => {
    onClose()
    setTimeout(() => {
      onBought()
    }, 500)
  }

  const handleInstallment = () => {
    onClose()
    setTimeout(() => {
      onInstallment()
    }, 500)
  }

  const onBackdropPress = () => {
    onClose()
    onChangeStatus && onChangeStatus()
  }
  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onBackdropPress}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      <AppBlock background={light.white} padding={AppConstant.APP_ALIGNMENT_DEFAULT} radius={12} width={428}>
        <AppText size={20} weight="500">
          {t(LanguageType.PaymentForm)}
        </AppText>
        <AppButton
          onPress={handleBought}
          primary
          width={404}
          height={44}
          mt={AppConstant.APP_ALIGNMENT_DEFAULT}
          text={t(LanguageType.Bought)}
        />
        <AppButton
          onPress={handleInstallment}
          mb={AppConstant.BOTTOM + 20}
          white
          width={404}
          height={44}
          mt={AppConstant.APP_ALIGNMENT_DEFAULT}
          text={t(LanguageType.Installment)}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalSelectTypeBuy

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
})
