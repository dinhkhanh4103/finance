import React from 'react'
import {StyleSheet} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const ResultLoanScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const onSubmit = () => {
    navigation.popToTop()
  }
  return (
    <AppBlock style={styles.container}>
      <AppBlock flex center middle ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
        <AppText color={light.primary_1} size={24} weight={'600'}>
          {'Gửi yêu cầu vay thành công'}
        </AppText>
        <AppText color={light.black_02} size={14} mt={12}>
          {t(LanguageType.SuccessfulLoanNote as never)}
        </AppText>
      </AppBlock>

      <AppButton
        primary
        text={t(LanguageType.GoBackHome as never) as string}
        textStyle={styles.submitText}
        width={404}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '600',
  },
})

export default ResultLoanScreen
