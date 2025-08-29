import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import {useGetAllBank} from 'app/api/bank/Bank'
import {ResponseGetAllBank} from 'app/api/bank/Bank.typs'
import HandleLoading from 'app/component/modal/HandleLoading'
import ModalSubmit from 'app/component/modal/ModalSubmit'
import {ParamsRootNav} from 'app/navigation/params'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import DataUtils from '@smileTech/utils/DataUtils'

const LoanOnlineTab6 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
      money: string
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const {data, isLoading} = useGetAllBank()

  const [bankId, setBankId] = useState(0)
  const [accountNumber, setAccountNumber] = useState('')
  const [accountName, setAccountName] = useState('')

  const [isFocusedBank, setIsFocusedBank] = useState(false)
  const [isFocusedAccountNumber, setIsFocusedAccountNumber] = useState(false)
  const [isFocusedAccountName, setIsFocusedAccountName] = useState(false)
  const [showFooter, setShowFooter] = useState(true)
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  const [errorName, setErrorName] = useState('')
  const [errorNumber, setErrorNumber] = useState('')

  const onFocusBank = () => setIsFocusedBank(true)
  const onBlurBank = () => setIsFocusedBank(false)

  const onFocusAccountNumber = () => {
    setIsFocusedAccountNumber(true)
    setShowFooter(false)
    setErrorNumber('')
  }
  const onBlurAccountNumber = () => {
    setIsFocusedAccountNumber(false)
    setShowFooter(true)
    setErrorNumber(DataUtils.containsOnlyDigits(accountNumber) ? '' : t(LanguageType.EnterNumberOnly))
  }
  const onFocusAccountName = () => {
    setIsFocusedAccountName(true)
    setShowFooter(false)
    setErrorName('')
  }
  const onBlurAccountName = () => {
    setIsFocusedAccountName(false)
    setShowFooter(true)
    setAccountName(prevState => prevState.toUpperCase())
    setErrorName(DataUtils.validateName(accountName) ? '' : t(LanguageType.validateName))
  }

  const onSelectBank = (item: ResponseGetAllBank) => {
    setBankId(item.id || 0)
  }

  const disabled = !accountNumber || !accountName || !bankId || !!errorNumber || !!errorName

  const toggleSubmitModal = () => setShowSubmitModal(prevState => !prevState)

  const [processing, setProcessing] = useState(false)
  const openSubmitModal = () => {
    setProcessing(true)
    setTimeout(() => {
      toggleSubmitModal()
      setProcessing(false)
    }, 500)
  }

  const onSubmit = () => {
    props.route.onTabChange(6, {
      bank_id: bankId,
      bank_account_name: accountNumber,
      account_name: accountName,
    })
  }

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        6/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.BankAccountInformation as never)}
      </AppText>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        contentContainerStyle={styles.scrollView}
        keyboardShouldPersistTaps={'handled'}>
        <AppText size={15}>{t(LanguageType.Bank)}</AppText>
        {data?.data ? (
          <Dropdown
            data={data?.data}
            labelField={'name_bank'}
            placeholder={t(LanguageType.ChooseBank)}
            valueField={'id'}
            onChange={onSelectBank}
            search
            searchPlaceholder={t('search')}
            style={isFocusedBank ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            onFocus={onFocusBank}
            onBlur={onBlurBank}
            renderRightIcon={() => <IconArrowDown fill={light.black_04} />}
          />
        ) : null}
        <AppTextInput
          label={t(LanguageType.AccountNumber)}
          labelStyle={styles.label}
          value={accountNumber}
          onChangeText={setAccountNumber}
          inputStyle={isFocusedAccountNumber ? styles.inputFocusStyle : styles.inputStyle}
          inputTextStyle={styles.inputTextStyle}
          onFocus={onFocusAccountNumber}
          onBlur={onBlurAccountNumber}
          keyboardType="number-pad"
          placeholder={t(LanguageType.InputAccountNumber)}
          errorMessage={errorNumber}
        />
        <AppTextInput
          label={t(LanguageType.AccountName)}
          labelStyle={styles.label}
          value={accountName}
          onChangeText={setAccountName}
          inputStyle={isFocusedAccountName ? styles.inputFocusStyle : styles.inputStyle}
          inputTextStyle={styles.inputTextStyle}
          onFocus={onFocusAccountName}
          onBlur={onBlurAccountName}
          placeholder={'NGUYEN VAN A'}
          errorMessage={errorName}
        />
      </KeyboardAwareScrollView>

      {showFooter ? (
        <AppProcessingButton
          width={404}
          primary
          text={t(LanguageType.confirm) as string}
          textStyle={styles.confirmText}
          mb={bottom + AppConstant.BOTTOM || 10}
          onPress={openSubmitModal}
          // disabled={disabled}
          processing={processing}
        />
      ) : null}

      <HandleLoading isVisible={isLoading} />
      <ModalSubmit
        isVisible={showSubmitModal}
        onClose={toggleSubmitModal}
        renderTitle={
          <AppText center size={16} color={light.black_01}>
            Bạn có chắc chắn muốn vay vốn online với mức vay là{' '}
            <AppText color={light.primary_1} size={16} weight={'600'}>
              {CurrencyFormatter(Number(props.route.money), ' VNĐ')}
            </AppText>{' '}
            không?
          </AppText>
        }
        onSubmit={onSubmit}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    marginTop: 20,
  },
  label: {
    fontSize: 15,
    color: light.primary_4,
    marginTop: appSize(12),
  },
  confirmText: {
    fontSize: 16,
    fontWeight: '500',
  },
  inputStyle: {
    borderRadius: appSize(12),
    borderColor: light.black_05,
  },
  inputFocusStyle: {
    borderRadius: appSize(12),
    borderColor: light.primary_3,
  },
  inputTextStyle: {
    fontSize: 14,
  },
  dropdownFocus: {
    height: appSize(50),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: light.primary_3,
    marginTop: appSize(8),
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
  placeholderStyle: {
    fontSize: 14,
    marginLeft: appSize(0),
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 14,
    marginLeft: appSize(0),
    color: light.primary_4,
  },
  itemTextStyle: {
    color: light.black_01,
  },
})

export default LoanOnlineTab6
