import React, {ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  title?: string
  renderBody?: ReactNode
}
const ModalMoreInfo = ({isVisible, onClose, title, renderBody}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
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
      <AppBlock background={'white'} radius={24} width={428} padding={16} pb={bottom + AppConstant.BOTTOM}>
        <AppBlock>
          <AppText size={16} weight={'600'}>
            {title}
          </AppText>

          {renderBody && renderBody}
        </AppBlock>

        <TouchableOpacity onPress={onClose}>
          <AppBlock center pv={12} background={light.primary_1} radius={12}>
            <AppText color={light.white_10} size={16} weight={'600'}>
              {t(LanguageType.understood as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalMoreInfo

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
