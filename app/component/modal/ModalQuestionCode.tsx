import {Linking, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import ReactNativeModal from 'react-native-modal'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import AppButton from '@smileTech/elements/AppButton'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalQuestionCode = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const onCall = () => {
    Linking.openURL('tel://1900105951').then()
  }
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
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      <AppBlock background="white" padding={14} radius={16} width={428}>
        <AppText size={16} weight="600" color={light.primary4} mb={16}>
          {t(LanguageType.introductionCode)}
        </AppText>
        <AppText mb={12}>{t(LanguageType.detailCode)}</AppText>
        <AppBlock row center>
          <AppText>{t(LanguageType.phoneHelp)}</AppText>
          <TouchableOpacity onPress={onCall}>
            <AppText primary size={14} weight="600">
              1900 105 951
            </AppText>
          </TouchableOpacity>
        </AppBlock>
        <AppButton width={400} mt={24} onPress={onClose} primary text={t(LanguageType.understood)} />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalQuestionCode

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
