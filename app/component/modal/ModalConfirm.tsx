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
  children?: ReactNode
  onConfirm?: () => void
}
const ModalConfirm = ({isVisible, onClose, children, onConfirm}: Props) => {
  const {t} = useTranslation()

  const _onConfirm = () => {
    onConfirm && onConfirm()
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
      <AppBlock background={'white'} radius={24} width={360}>
        {children}

        <TouchableOpacity onPress={_onConfirm}>
          <AppBlock center pv={12} mt={12}>
            <AppText color={light.primary_1} size={15} weight={'600'}>
              {t(LanguageType.confirm as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>

        <AppBlock height={1} width={360} background={light.black_06} />

        <TouchableOpacity onPress={onClose}>
          <AppBlock center pv={12}>
            <AppText color={light.red_01} size={15} weight={'600'}>
              {t(LanguageType.Cancel as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalConfirm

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
