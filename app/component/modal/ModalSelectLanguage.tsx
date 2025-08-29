import React, {ReactNode} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import IconFlagVN from 'assets/icon/IconFlagVN'
import DataLocal from '@smileTech/data/DataLocal'
import IconFlagEN from 'assets/icon/IconFlagEN'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalSelectLanguage = ({isVisible, onClose}: Props) => {
  const {t, i18n} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const language = DataLocal.language

  const listLanguageButton: {
    title: string
    icon: ReactNode
    key_language: 'vi' | 'en' | null
  }[] = [
    {
      title: t(LanguageType.Vietnamese) as string,
      icon: <IconFlagVN width={30} />,
      key_language: 'vi',
    },
    {
      title: t(LanguageType.English) as string,
      icon: <IconFlagEN width={30} />,
      key_language: 'en',
    },
  ]
  const changeLanguage = (key_language: 'vi' | 'en' | null) => {
    if (key_language !== language) {
      setTimeout(async () => {
        await DataLocal.saveLanguage(key_language)
        i18n.changeLanguage(key_language as string).then()
      }, 500)
    }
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
      style={[styles.container, {paddingBottom: bottom}]}>
      <AppBlock background={'white'} radius={24} width={428} padding={16}>
        <AppBlock>
          <AppText size={18} weight={'600'} color={light.black_01}>
            {t(LanguageType.ChooseLanguage)}
          </AppText>
        </AppBlock>

        {listLanguageButton &&
          listLanguageButton.map((item, index) => (
            <TouchableOpacity key={index} onPress={() => changeLanguage(item.key_language)}>
              <AppBlock
                row
                middle
                center
                style={[styles.button, item.key_language === language && styles.selectedButton]}>
                {item.icon}
                <AppText
                  ml={12}
                  size={15}
                  weight={'500'}
                  color={item.key_language === language ? light.white_10 : light.primary_3}>
                  {item.title}
                </AppText>
              </AppBlock>
            </TouchableOpacity>
          ))}
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalSelectLanguage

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
  button: {
    borderWidth: 1,
    borderColor: light.primary_3,
    borderRadius: appSize(12),
    marginTop: appSize(16),
    paddingVertical: appSize(12),
  },
  selectedButton: {
    backgroundColor: light.primary_3,
  },
})
