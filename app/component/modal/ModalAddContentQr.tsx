import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import IconModal from 'assets/icon/IconModal'
import AppTextInput from '@smileTech/elements/form/AppTextInput'

type Props = {
  isVisible: boolean
  onClose: (money: string, content: string) => void
}
const ModalAddContentQr = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const [money, setMoney] = useState('')
  const [content, setContent] = useState('')

  const [isFocusMoney, setIsFocusMoney] = useState(false)
  const [isFocusContent, setIsFocusContent] = useState(false)

  const onFocusMoney = () => setIsFocusMoney(true)
  const onBlurMoney = () => setIsFocusMoney(false)

  const onFocusContent = () => setIsFocusContent(true)
  const onBlurContent = () => setIsFocusContent(false)

  const _onClose = () => {
    onClose(money, content)
    onBlurMoney()
    onBlurContent()
  }
  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={_onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT}
      avoidKeyboard={true}
      style={styles.container}>
      <AppBlock
        background={'white'}
        radius={24}
        width={428}
        padding={16}
        pb={bottom + AppConstant.BOTTOM || 10}
        center>
        <AppBlock style={styles.header}>
          <IconModal />
        </AppBlock>
        <AppText size={18} weight={'600'} mv={16}>
          {t(LanguageType.AddContent as never)}
        </AppText>

        <AppTextInput
          onFocus={onFocusMoney}
          onBlur={onBlurMoney}
          value={money}
          onChangeText={setMoney}
          keyboardType={'number-pad'}
          inputStyle={isFocusMoney ? styles.inputStyleFocus : styles.inputStyle}
          placeholder={t(LanguageType.InputMoney as never) as string}
          inputTextStyle={styles.inputTextStyle}
          rightComponent={
            <AppBlock row center>
              <AppBlock width={1} height={30} background={light.black_05} mr={8} />
              <AppText color={light.black_04} size={14}>
                VNĐ
              </AppText>
            </AppBlock>
          }
        />
        <AppBlock height={16} />
        <AppTextInput
          onFocus={onFocusContent}
          onBlur={onBlurContent}
          value={content}
          onChangeText={setContent}
          inputStyle={isFocusContent ? styles.inputStyleFocus : styles.inputStyle}
          placeholder={t(LanguageType.InputContent as never) as string}
          inputTextStyle={styles.inputTextStyle}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalAddContentQr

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
  inputStyle: {
    borderRadius: appSize(12),
  },
  inputStyleFocus: {
    borderRadius: appSize(12),
    borderColor: light.primary_3,
  },
  inputTextStyle: {
    fontSize: 16,
    fontWeight: '600',
    color: light.primary_1,
  },
})
