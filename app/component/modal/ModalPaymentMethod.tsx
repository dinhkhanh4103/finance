import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {PaymentType} from 'app/api/payment/payment.type'
import IconModal from 'assets/icon/IconModal'

type Props = {
  isVisible: boolean
  onClose: () => void
}
const ModalPaymentMethod = ({isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const navigation = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const recurringPayment = () => {
    navigation.navigate('PaymentScreen', {paymentType: PaymentType.RecurringPayment})
    onClose()
  }
  const prepayment = () => {
    navigation.navigate('PaymentScreen', {paymentType: PaymentType.Prepayment})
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
        <TouchableOpacity onPress={onClose} style={styles.buttonModal}>
          <IconModal />
        </TouchableOpacity>

        <AppBlock center>
          <AppText color={light.primary_4} size={18} weight={'600'}>
            {t(LanguageType.PaymentForm as never)}
          </AppText>
        </AppBlock>

        <TouchableOpacity onPress={recurringPayment}>
          <AppBlock pv={16} style={styles.border}>
            <AppText color={light.primary_4} size={16} weight={'500'}>
              {t(LanguageType.RecurringPayment as never)}
            </AppText>
            <AppText color={light.black_04} size={14} mt={12}>
              {t(LanguageType.RecurringPayment2 as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>

        <TouchableOpacity onPress={prepayment}>
          <AppBlock pv={16}>
            <AppText color={light.primary_4} size={16} weight={'500'}>
              {t(LanguageType.Prepayment as never)}
            </AppText>
            <AppText color={light.black_04} size={14} mt={12}>
              {t(LanguageType.Prepayment2 as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalPaymentMethod

const styles = StyleSheet.create({
  buttonModal: {
    alignSelf: 'center',
    paddingVertical: appSize(20),
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  border: {
    borderBottomWidth: 1,
    borderColor: light.black_06,
  },
})
