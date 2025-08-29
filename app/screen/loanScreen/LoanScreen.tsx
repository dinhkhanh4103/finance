import React, {useCallback, useEffect, useState} from 'react'
import {LayoutAnimation, StyleSheet, TouchableOpacity} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack'

import {useCreateLoanInformation, useGetInterestRate} from 'app/api/loan/loan'
import AppHeader from 'app/component/header/AppHeader'
import HandleLoading from 'app/component/modal/HandleLoading'
import ModalLoanPurpose from 'app/component/modal/ModalLoanPurpose'
import ModalReceiveMoneyForm from 'app/component/modal/ModalReceiveMoneyForm'
import AppSlider from 'app/component/slider/AppSlider'
import {ParamsRootNav} from 'app/navigation/params'
import {LoanType} from 'app/screen/loanScreen/loan.type'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'
import IconCheck from 'assets/icon/IconCheck'
import IconUnCheck from 'assets/icon/IconUnCheck'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import DataUtils from '@smileTech/utils/DataUtils'

const MIN_MONEY = 1000000
const MAX_MONEY = 1000000000

const MIN_TIME = 6
const MAX_TIME = 36
const LoanScreen = ({route}: StackScreenProps<ParamsRootNav, 'LoanScreen'>) => {
  const loanType = route.params?.loanType
  const orderData = route.params?.orderData
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const {data: dataInterestRate, isLoading: isLoadingInterestRate} = useGetInterestRate()

  const limitErrorText = t(LanguageType.LimitInputError) as string

  const [money, setMoney] = useState('')
  const [isFocusMoney, setIsFocusMoney] = useState(false)
  const [errorMoney, setErrorMoney] = useState('')

  const [time, setTime] = useState('')
  const [isFocusTime, setIsFocusTime] = useState(false)
  const [errorTime, setErrorTime] = useState('')

  const [showFooter, setShowFooter] = useState(true)

  const {mutate: createLoanInformation, isLoading} = useCreateLoanInformation()

  const [paymentPerPeriod, setPaymentPerPeriod] = useState(0)
  const [totalPayment, setTotalPayment] = useState(0)
  const [totalProfit, setTotalProfit] = useState(0)
  const [interestRate, setInterestRate] = useState(0)

  const onGoToTerm = () => navigate('TermLoanScreen')

  const onFocusMoney = () => {
    setIsFocusMoney(true)
    setErrorMoney('')
    setShowFooter(false)
  }
  const onBlurMoney = () => {
    setIsFocusMoney(false)
    setShowFooter(true)
    if (Number(money) > MAX_MONEY || Number(money) < MIN_MONEY) {
      setErrorMoney(limitErrorText)
    }
    // updateLoanInfo()
  }

  const onChangeMoney = (v: number) => {
    setMoney(v.toString())
    setErrorMoney('')
  }

  const onFocusTime = () => {
    setIsFocusTime(true)
    setErrorTime('')
    setShowFooter(false)
  }
  const onBlurTime = () => {
    setIsFocusTime(false)
    setShowFooter(true)
    if (Number(time) > MAX_TIME || Number(time) < MIN_TIME) {
      setErrorTime(limitErrorText)
    }
    // updateLoanInfo()
  }

  const onChangeTime = (v: number) => {
    setTime(v.toString())
    setErrorTime('')
  }

  const [isFocusLoanPurpose, setIsFocusLoanPurpose] = useState(false)
  const [isFocusReceiveMoney, setIsFocusReceiveMoney] = useState(false)
  const school = t(LanguageType.school)
  const work = t(LanguageType.work)
  const buy = t(LanguageType.buy)
  const dataLoanPurpose = [school, work, buy]
  const [loanPurposeIndex, setLoanPurposeIndex] = useState(-1)

  const openLoanPurposeModal = () => setIsFocusLoanPurpose(true)
  const closeLoanPurposeModal = (value?: number) => {
    if (typeof value === 'number' && value > -1) {
      setLoanPurposeIndex(value)
    }
    setIsFocusLoanPurpose(false)
  }

  const dataReceiveMoney = [
    {
      title: 'Online',
      description: t(LanguageType.ReceiveMoneyOnlineDetail) as string,
    },
    {
      title: t(LanguageType.Direct) as string,
      description: t(LanguageType.ReceiveMoneyDirectDetail) as string,
    },
  ]
  const [receiveMoneyIndex, setReceiveMoneyIndex] = useState(-1)

  const openReceiveMoneyModal = () => setIsFocusReceiveMoney(true)
  const closeReceiveMoneyModal = (index?: number) => {
    setIsFocusReceiveMoney(false)
    if (typeof index === 'number') {
      setReceiveMoneyIndex(index)
    }
  }

  const [checkedConfirm, setCheckedConfirm] = useState(false)

  const toggleCheckConfirm = () => setCheckedConfirm(prevState => !prevState)

  const onSuccess = () => {
    if (loanType === LoanType.Quick) {
      navigate('VerifyLoanQuickScreen', {
        money,
        loan_purpose: loanPurposeIndex + 1,
        form_receiving_money: receiveMoneyIndex + 1,
        orderData,
      })
    } else {
      navigate('VerifyLoanOnlineScreen', {money, orderData})
    }
  }

  const onSubmit = useCallback(() => {
    if (money && time) {
      createLoanInformation(
        {
          time_loan: Number(time),
          loan_amount: Number(money),
          type: loanType,
        },
        {
          onSuccess(res) {
            console.log(res)

            if (DataUtils.successfully(res) && res.data?.updatedLoanInfo) {
              // setPaymentPerPeriod(res.data.updatedLoanInfo.payment_per_period || 0)
              // setTotalPayment(res.data.updatedLoanInfo.total_payment || 0)
              // setTotalProfit(res.data.updatedLoanInfo.total_profit || 0)
              // setInterestRate(Number(res.data.updatedLoanInfo.interest_rate) * 100 || 0)
              onSuccess()
            } else {
              showFlashMessageError(res)
            }
          },
          onError(err) {
            showFlashMessageError(err)
          },
        },
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [money, time])

  const disable =
    !money ||
    !time ||
    !checkedConfirm ||
    (loanType === LoanType.Quick ? receiveMoneyIndex === -1 : false) ||
    (loanType === LoanType.Quick ? loanPurposeIndex === -1 : false)

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    if (money && time) {
      const interest_rate = dataInterestRate?.data?.interest_rate || 0
      const loan_amount = Number(money)
      const time_loan = Number(time)

      const total_profit = loan_amount * interest_rate * time_loan
      setInterestRate(interest_rate || 0)
      setTotalProfit(total_profit)
      setPaymentPerPeriod((loan_amount + total_profit) / time_loan)
      setTotalPayment(total_profit + loan_amount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [money, time])

  useEffect(() => {
    if (orderData) {
      setLoanPurposeIndex(0)
    }
  }, [orderData])
  const handleChange = (text: string) => {
    setMoney(text)
  }
  return (
    <AppBlock style={styles.container}>
      <AppHeader
        title={
          loanType === LoanType.Quick
            ? (t(LanguageType.QuickLoan) as string)
            : (t(LanguageType.OnlineLoan) as string)
        }
      />

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        keyboardShouldPersistTaps={'handled'}>
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT} pb={40}>
          <AppText size={24} weight={'600'} mb={28}>
            {t(LanguageType.ApplyALoan)}
          </AppText>

          <AppTextInput
            label={t(LanguageType.AmountYouWantBorrow) as string}
            labelStyle={styles.labelStyle}
            onFocus={onFocusMoney}
            onBlur={onBlurMoney}
            inputStyle={isFocusMoney ? styles.inputStyleFocus : styles.inputStyle}
            inputTextStyle={errorMoney ? styles.inputTextErrorStyle : styles.inputTextStyle}
            keyboardType={'number-pad'}
            value={DataUtils.formatCurrency(money)}
            onChangeText={handleChange}
            errorMessage={errorMoney}
            rightComponent={
              <AppBlock row center>
                <AppBlock width={1} height={30} background={light.black_05} mr={8} />
                <AppText color={light.black_04} size={14}>
                  VNĐ
                </AppText>
              </AppBlock>
            }
          />

          <AppSlider
            minimumValue={MIN_MONEY}
            maximumValue={MAX_MONEY}
            step={1000000}
            onValueChange={m => onChangeMoney(m)}
            value={Number(money.replace(/,/g, ''))}
            // onSlidingComplete={updateLoanInfo}
          />

          <AppBlock row space={'between'} mb={16}>
            <AppText color={light.black_04} size={10}>
              {CurrencyFormatter(MIN_MONEY, 'VNĐ')}
            </AppText>
            <AppText color={light.black_04} size={10}>
              {CurrencyFormatter(MAX_MONEY, 'VNĐ')}
            </AppText>
          </AppBlock>

          <AppTextInput
            label={t(LanguageType.TimeLimitGrant) as string}
            labelStyle={styles.labelStyle}
            onFocus={onFocusTime}
            onBlur={onBlurTime}
            inputStyle={isFocusTime ? styles.inputStyleFocus : styles.inputStyle}
            inputTextStyle={errorTime ? styles.inputTextErrorStyle : styles.inputTextStyle}
            keyboardType={'number-pad'}
            value={time}
            onChangeText={setTime}
            errorMessage={errorTime}
            rightComponent={
              <AppBlock row center>
                <AppBlock width={1} height={30} background={light.black_05} mr={8} />
                <AppText color={light.black_04} size={14}>
                  {t(LanguageType.Month)}
                </AppText>
              </AppBlock>
            }
          />

          <AppSlider
            minimumValue={MIN_TIME}
            maximumValue={MAX_TIME}
            step={1}
            onValueChange={onChangeTime}
            value={Number(time)}
            // onSlidingComplete={updateLoanInfo}
          />

          <AppBlock row space={'between'} mb={16}>
            <AppText color={light.black_04} size={10}>
              {`${MIN_TIME} ${t(LanguageType.Month)}`}
            </AppText>
            <AppText color={light.black_04} size={10}>
              {`${MAX_TIME} ${t(LanguageType.Month)}`}
            </AppText>
          </AppBlock>

          {totalProfit && totalPayment && paymentPerPeriod ? (
            <AppBlock>
              <AppBlock mb={16}>
                <AppText size={16}>{`${t(LanguageType.TotalInterestRate)} (${interestRate * 100}%/${t(
                  LanguageType.Month,
                )})`}</AppText>
                <AppText
                  color={light.black_02}
                  size={20}
                  weight={'600'}
                  mt={12}
                  mb={16}>{`${CurrencyFormatter(totalProfit, ' VNĐ')}`}</AppText>
              </AppBlock>

              <AppBlock mb={16}>
                <AppText size={16}>{`${t(LanguageType.RecurringPaymentAmount)}`}</AppText>
                <AppText
                  color={light.black_02}
                  size={20}
                  weight={'600'}
                  mt={12}
                  mb={16}>{`${CurrencyFormatter(paymentPerPeriod, ' VNĐ')}/${t(
                  LanguageType.Month,
                )}`}</AppText>
              </AppBlock>

              <AppBlock mb={16}>
                <AppText size={16}>{`${t(LanguageType.TotalPayable)}`}</AppText>
                <AppText
                  color={light.black_02}
                  size={20}
                  weight={'600'}
                  mt={12}
                  mb={16}>{`${CurrencyFormatter(totalPayment, ' VNĐ')}`}</AppText>
              </AppBlock>
            </AppBlock>
          ) : null}
          {loanType === LoanType.Quick ? (
            <>
              <ExpandButton
                label={t(LanguageType.LoanPurpose) as string}
                placeholder={t(LanguageType.SelectPurpose) as string}
                isFocus={isFocusLoanPurpose}
                onPress={openLoanPurposeModal}
                disabled={!!orderData}
                value={
                  orderData
                    ? dataLoanPurpose[0]
                    : loanPurposeIndex !== -1
                    ? dataLoanPurpose[loanPurposeIndex]
                    : ''
                }
              />
              <ExpandButton
                label={t(LanguageType.ReceiveMoneyForm) as string}
                placeholder={t(LanguageType.SelectForm) as string}
                isFocus={isFocusReceiveMoney}
                onPress={openReceiveMoneyModal}
                value={receiveMoneyIndex !== -1 ? dataReceiveMoney[receiveMoneyIndex].title : ''}
              />
            </>
          ) : null}
          <TouchableOpacity onPress={toggleCheckConfirm} activeOpacity={0.8}>
            <AppBlock row center mt={12}>
              {checkedConfirm ? (
                <IconCheck stroke={light.primary_1} width={24} />
              ) : (
                <IconUnCheck width={24} />
              )}
              <AppBlock flex ml={12}>
                <AppText color={light.black_02}>
                  {t(LanguageType.ConfirmTerms)}
                  <AppText color={light.primary_1} weight={'600'} onPress={onGoToTerm}>
                    {t(LanguageType.Terms)}
                  </AppText>
                </AppText>
              </AppBlock>
            </AppBlock>
          </TouchableOpacity>
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        width={400}
        primary
        confirm={false}
        text={t(LanguageType.confirm) as string}
        textStyle={styles.textButton}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
        disabled={disable}
        processing={isLoading}
      />
      {/* )} */}

      <HandleLoading isVisible={isLoadingInterestRate} />
      <ModalLoanPurpose
        isVisible={isFocusLoanPurpose}
        onClose={closeLoanPurposeModal}
        data={dataLoanPurpose}
      />

      <ModalReceiveMoneyForm
        isVisible={isFocusReceiveMoney}
        onClose={closeReceiveMoneyModal}
        data={dataReceiveMoney}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  labelStyle: {
    fontSize: 16,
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
  inputTextErrorStyle: {
    fontSize: 16,
    fontWeight: '600',
    color: light.red_01,
  },
  textButton: {
    fontSize: 16,
    fontWeight: '500',
  },
})

export default LoanScreen
