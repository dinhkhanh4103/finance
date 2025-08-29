import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import IconModal from 'assets/icon/IconModal'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: (index?: number) => void
  data: {title: string; description: string}[]
}
const ModalReceiveMoneyForm = ({isVisible, onClose, data}: Props) => {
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
      <AppBlock
        background={'white'}
        radius={24}
        width={428}
        padding={AppConstant.APP_ALIGNMENT_DEFAULT}
        pb={bottom + AppConstant.BOTTOM || 10}>
        <AppBlock style={styles.header}>
          <IconModal />
        </AppBlock>

        <AppBlock center mv={16}>
          <AppText weight={'600'} size={18}>
            {t(LanguageType.ReceiveMoneyForm as never)}
          </AppText>
        </AppBlock>

        <AppBlock>
          {data.map((item, index) => (
            <TouchableOpacity key={item.title} onPress={() => onClose(index)}>
              <AppBlock mt={16}>
                <AppText size={16} weight={'500'}>
                  {item.title}
                </AppText>
                <AppText size={14} color={light.black_04} mt={12} mb={16}>
                  {item.description}
                </AppText>
              </AppBlock>

              {index !== data.length - 1 && <AppBlock width={404} height={1} background={light.black_06} />}
            </TouchableOpacity>
          ))}
        </AppBlock>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalReceiveMoneyForm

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
  header: {
    alignItems: 'center',
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    paddingBottom: appSize(12),
  },
})
