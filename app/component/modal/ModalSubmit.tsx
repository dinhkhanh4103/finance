import React, {ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useTranslation} from 'react-i18next'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  onSubmit?: () => void
  title?: string
  renderTitle?: ReactNode
}
const ModalSubmit = ({isVisible, onClose, onSubmit, title, renderTitle}: Props) => {
  const {t} = useTranslation()
  const _onSubmit = () => {
    setTimeout(() => {
      onSubmit && onSubmit()
    }, 500)
    onClose()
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
      <AppBlock background={'white'} radius={24} width={364}>
        <AppBlock padding={16}>
          {title && (
            <AppText size={16} center>
              {title}
            </AppText>
          )}

          {renderTitle && renderTitle}
        </AppBlock>

        <TouchableOpacity onPress={_onSubmit}>
          <AppBlock center pv={12}>
            <AppText color={light.primary_1} size={16} weight={'600'}>
              {t(LanguageType.Sure)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>

        <AppBlock width={364} height={1} background={light.black_06} />

        <TouchableOpacity onPress={onClose}>
          <AppBlock center pv={12}>
            <AppText color={light.red_01} size={16} weight={'600'}>
              {t(LanguageType.Cancel)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalSubmit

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
