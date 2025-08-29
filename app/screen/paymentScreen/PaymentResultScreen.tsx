import React from 'react'
import {StyleSheet} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import AppButton from '@smileTech/elements/AppButton'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'

const PaymentResultScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const isSuccess = false

  const goHome = () => navigation.popToTop()
  const goBack = () => navigation.goBack()

  return (
    <AppBlock style={styles.container}>
      <AppBlock flex middle center ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
        {/*TODO : Add animation*/}

        {isSuccess ? (
          <AppBlock>
            <AppText color={light.primary_3} size={24} weight={'600'}>
              {t(LanguageType.PaymentSuccess as never)}
            </AppText>
          </AppBlock>
        ) : (
          <AppBlock center>
            <AppText color={light.red_01} size={24} weight={'600'}>
              {t(LanguageType.PaymentFail as never)}
            </AppText>

            <AppText color={light.black_01} size={14} center mt={12}>
              {t(LanguageType.PaymentFailDetail as never)}
            </AppText>
          </AppBlock>
        )}
      </AppBlock>

      <AppButton
        text={t(LanguageType.ContinuePay as never) as string}
        width={400}
        mb={12}
        style={styles.backButton}
        textStyle={styles.backButtonText}
        onPress={goBack}
      />
      <AppButton
        primary
        text={t(LanguageType.GoBackHome as never) as string}
        width={400}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={goHome}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
    borderRadius: appSize(12),
  },
  backButtonText: {
    color: light.primary_1,
  },
})

export default PaymentResultScreen
