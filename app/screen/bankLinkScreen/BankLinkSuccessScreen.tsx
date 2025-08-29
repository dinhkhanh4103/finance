import React from 'react'
import {StyleSheet} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import Images from 'assets/image/Images'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const BankLinkSuccessScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const goHome = () => {
    navigation.popToTop()
  }
  return (
    <AppBlock style={styles.container}>
      <AppBlock flex middle center>
        <AppImage source={Images.BankLinkSuccess} width={AppConstant.WIDTH_MARGIN_HORIZONTAL} height={240} />

        <AppText color={light.primary_1} size={24} weight={'600'} mt={44}>
          {t(LanguageType.BankLinkSuccess as never)}
        </AppText>
        <AppText color={light.black_02} size={14} mt={8}>
          {t(LanguageType.BankLinkSuccess2 as never)}
        </AppText>
      </AppBlock>

      <AppButton
        primary
        width={400}
        text={t(LanguageType.GoBackHome as never) as string}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={goHome}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
})

export default BankLinkSuccessScreen
