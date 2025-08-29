import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import IconClose from 'assets/icon/IconClose'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalConfirmBankFail = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const goBack = () => {
    navigation.goBack()
    onClose()
  }
  const goHome = () => {
    navigation.popToTop()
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
      <AppBlock
        background={'white'}
        radius={24}
        width={428}
        ph={AppConstant.APP_ALIGNMENT_DEFAULT}
        pb={bottom + AppConstant.BOTTOM || 10}>
        <AppBlock row space={'between'} center style={styles.header}>
          <AppBlock height={48} />
          <TouchableOpacity onPress={onClose}>
            <IconClose width={24} />
          </TouchableOpacity>
        </AppBlock>

        <AppBlock mt={16} mb={100}>
          <AppText color={light.primary_4} size={16} mt={16}>
            {t(LanguageType.SelectAuthMethod as never)}
          </AppText>
        </AppBlock>

        <TouchableOpacity onPress={goHome}>
          <AppBlock center pv={12} background={light.primary_1} radius={12}>
            <AppText color={light.white_10} size={16}>
              {t(LanguageType.confirm as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>

        <TouchableOpacity onPress={goBack}>
          <AppBlock center pv={12} mt={12} radius={12} style={styles.cancelButton}>
            <AppText color={light.primary_1} size={16}>
              {t(LanguageType.Cancel as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalConfirmBankFail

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
  cancelButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
  },
  header: {
    borderBottomWidth: 1,
    borderColor: light.black_06,
  },
})
