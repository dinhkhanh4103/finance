import {StyleSheet} from 'react-native'
import React from 'react'
import AppConstant from '@smileTech/config/AppConstant'
import {useTranslation} from 'react-i18next'
import ReactNativeModal from 'react-native-modal'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import BiometricsAnimation from '../animation/BiometricsAnimation'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppButton from '@smileTech/elements/AppButton'

type Props = {
  isVisible: boolean
  onClose: () => void
  onHandle: () => void
}
const ModalBiometry = ({isVisible, onClose, onHandle}: Props) => {
  const {t} = useTranslation()

  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT + AppConstant.BOTTOM}
      style={styles.container}>
      <AppBlock
        center
        background={light.white}
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        padding={20}
        radius={24}>
        <BiometricsAnimation />
        <AppText size={14} weight="500" center black>
          {t(LanguageType.TextBiometries)}
        </AppText>
        <AppText mt={12} size={10} weight="400" center color={light.black3}>
          {t(LanguageType.NoteBiometries)}
        </AppText>
        <AppButton
          primary
          onPress={onHandle}
          text={t(LanguageType.confirm) as string}
          width={360}
          height={44}
          mt={50}
          textStyle={styles.textButton}
        />
        <AppButton
          primary
          onPress={onClose}
          text={t(LanguageType.Later) as string}
          width={360}
          height={44}
          mt={12}
          white
          style={styles.buttonLate}
          textStyle={styles.textButtonLate}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalBiometry

const styles = StyleSheet.create({
  buttonLate: {
    borderWidth: 1,
    borderColor: light.primary,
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
  textButton: {
    fontSize: 14,
    fontWeight: '700',
  },
  textButtonLate: {
    fontSize: 14,
    fontWeight: '700',
    color: light.primary,
  },
})
