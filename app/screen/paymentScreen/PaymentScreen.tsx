import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {PaymentType} from 'app/api/payment/payment.type'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

const PaymentScreen = ({navigation, route}: StackScreenProps<ParamsRootNav, 'PaymentScreen'>) => {
  const paymentType = route?.params?.paymentType
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const [showFooter, setShowFooter] = useState(true)
  const [processing, setProcessing] = useState(false)
  const onFocusInputMoney = () => setShowFooter(false)
  const onBlurInputMoney = () => setShowFooter(true)

  const data = [
    {value: '1', label: '146S235TZFZZA84'},
    {value: '2', label: '146S235TZFZZA84'},
    {value: '3', label: '146S235TZFZZA84'},
  ]

  const dataMethod = [
    {value: '1', label: t(LanguageType.wallet)},
    {value: '2', label: t(LanguageType.bank)},
  ]

  const onChange = () => {
    //
  }

  const renderItem = () => (
    <AppBlock padding={[12, 16, 0, 16]}>
      <AppBlock row space={'between'} mb={8}>
        <AppText size={15}>07/05/2023 04:20</AppText>
        <AppText color={light.black_04}>146S235TZFZZA84</AppText>
      </AppBlock>
      <AppBlock row space={'between'} mb={8}>
        <AppText color={light.black_04}>{t(LanguageType.Duration as never)}</AppText>
        <AppText color={light.black_04}>6 {t(LanguageType.month)}</AppText>
      </AppBlock>
      <AppBlock row space={'between'}>
        <AppText color={light.black_04}>{t(LanguageType.Loan as never)}</AppText>
        <AppText size={15}>{CurrencyFormatter(20000000)}</AppText>
      </AppBlock>

      <AppBlock
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL - 30}
        height={1}
        background={light.black_06}
        mt={12}
      />
    </AppBlock>
  )

  const listAmount = [
    CurrencyFormatter(1000000),
    CurrencyFormatter(2000000),
    CurrencyFormatter(5000000),
    CurrencyFormatter(10000000),
    t(LanguageType.All as never),
    t(LanguageType.other as never),
  ]
  const [amountSelected, setAmountSelected] = useState(-1)

  const onSubmit = () => {
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      navigation.navigate('PaymentResultScreen')
    }, 500)
  }

  return (
    <AppBlock style={styles.container}>
      <AppHeader
        title={
          t(
            paymentType === PaymentType.RecurringPayment
              ? (LanguageType.RecurringPayment as never)
              : (LanguageType.Prepayment as never),
          ) as string
        }
      />

      <AppBlock padding={AppConstant.APP_ALIGNMENT_DEFAULT}>
        <AppText size={16}>{t(LanguageType.LoanAmount as never)}</AppText>
        <Dropdown
          data={data}
          labelField="label"
          valueField="value"
          onChange={onChange}
          renderItem={renderItem}
          style={styles.dropdown}
          placeholder={t(LanguageType.SelectLoanAmount as never) as string}
          containerStyle={styles.br12}
          placeholderStyle={styles.placeholderDropdown}
        />
      </AppBlock>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        keyboardShouldPersistTaps="handled">
        <AppBlock>
          <AppBlock shadow padding={AppConstant.APP_ALIGNMENT_DEFAULT} background={light.white}>
            <AppText color={light.primary_4} size={16}>
              {t(LanguageType.ContractCode as never)}
            </AppText>
            <AppText color={light.black_01} mt={8}>
              030723-12632-t1f93
            </AppText>

            <AppBlock row space={'between'} mt={12}>
              <AppBlock>
                <AppText color={light.primary_4} size={16}>
                  {t(LanguageType.LoanTerm as never)}
                </AppText>
                <AppText color={light.black_01} mt={8}>
                  31/07/2023
                </AppText>
              </AppBlock>
              <AppBlock>
                <AppText color={light.primary_4} size={16}>
                  {t(LanguageType.AmountToPay as never)}
                </AppText>
                <AppText color={light.black_01} mt={8}>
                  {CurrencyFormatter(6750000)}
                </AppText>
              </AppBlock>
            </AppBlock>
          </AppBlock>

          {paymentType === PaymentType.Prepayment && (
            <AppBlock padding={AppConstant.APP_ALIGNMENT_DEFAULT}>
              <AppText color={light.primary_4} size={16}>
                {t(LanguageType.AmountYouWantPay as never)}
              </AppText>

              <AppBlock row wrap space={'between'} mt={8}>
                {listAmount.map((item, index) => (
                  <TouchableOpacity key={item} onPress={() => setAmountSelected(index)}>
                    <AppBlock
                      radius={8}
                      width={AppConstant.WIDTH_MARGIN_HORIZONTAL / 3 - 7}
                      center
                      border={1}
                      pv={16}
                      mb={12}
                      style={{borderColor: amountSelected === index ? light.primary_3 : light.black_06}}>
                      <AppText size={15} color={amountSelected === index ? light.primary_3 : light.black_04}>
                        {item}
                      </AppText>
                    </AppBlock>
                  </TouchableOpacity>
                ))}
              </AppBlock>

              {amountSelected === 5 && (
                <AppBlock style={styles.inputMoneyWrapper}>
                  <AppBlock flex>
                    <AppTextInput
                      inputStyle={styles.inputMoney}
                      keyboardType={'numeric'}
                      placeholder={t(LanguageType.InputNumber as never) as string}
                      onFocus={onFocusInputMoney}
                      onBlur={onBlurInputMoney}
                    />
                  </AppBlock>
                  <AppBlock height={34} width={1} background={light.black_05} />
                  <AppBlock padding={8}>
                    <AppText color={light.black_04}>VNĐ</AppText>
                  </AppBlock>
                </AppBlock>
              )}
            </AppBlock>
          )}

          <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT} mt={16}>
            <AppText size={16}>{t(LanguageType.PaymentMethod as never)}</AppText>
            <Dropdown
              data={dataMethod}
              labelField="label"
              valueField="value"
              onChange={onChange}
              style={styles.dropdown}
              placeholder={t(LanguageType.ChooseMethod as never) as string}
              placeholderStyle={styles.placeholderDropdown}
              containerStyle={styles.br12}
            />
          </AppBlock>
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        width={400}
        primary
        processing={processing}
        mb={bottom + AppConstant.BOTTOM || 10}
        text={t(LanguageType.Payment as never) as string}
        onPress={onSubmit}
      />
      {/* )} */}
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  inputMoneyWrapper: {
    flexDirection: 'row',
    borderRadius: appSize(12),
    borderWidth: 1,
    borderColor: light.black_05,
    alignItems: 'center',
    // paddingVertical: appSize(8),
    paddingHorizontal: appSize(12),
  },
  inputMoney: {
    borderWidth: 0,
  },
  dropdown: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
  br12: {
    borderRadius: appSize(12),
  },
  placeholderDropdown: {
    color: light.black_04,
    fontSize: 14,
  },
})

export default PaymentScreen
