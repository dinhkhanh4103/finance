import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import {DropDownItem} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

export const jobData = [
  {
    label: 'Công chức nhà nước',
    value: '1',
  },
  {
    label: 'Công nhân',
    value: '2',
  },
  {
    label: 'Hưu trí',
    value: '3',
  },
  {
    label: 'Kinh doanh cá nhân',
    value: '4',
  },
  {
    label: 'Phụ việc',
    value: '5',
  },
  {
    label: 'Học sinh/sinh viên',
    value: '6',
  },
  {
    label: 'Kinh doanh tự do',
    value: '7',
  },
  {
    label: 'Nội trợ',
    value: '8',
  },
  {
    label: 'Nhân viên công ty',
    value: '9',
  },
  {
    label: 'Quân nhân',
    value: '10',
  },
  {
    label: 'Nông dân',
    value: '11',
  },
]

const LoanOnlineTab3 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const [isFocusJob, setIsFocusJob] = useState(false)
  const [job, setJob] = useState('')

  const onFocusJob = () => setIsFocusJob(prevState => !prevState)
  const onChangeJob = (item: DropDownItem) => setJob(item.value)

  const [errorBusinessUnit, setErrorBusinessUnit] = useState('')
  const [isFocusBusinessUnit, setIsFocusBusinessUnit] = useState(false)
  const onFocusBusinessUnit = () => {
    setIsFocusBusinessUnit(true)
    setShowFooter(false)
    setErrorBusinessUnit('')
  }
  const onBlurBusinessUnit = () => {
    setIsFocusBusinessUnit(false)
    setShowFooter(true)
    setErrorBusinessUnit(DataUtils.validateName(companyName) ? '' : t(LanguageType.validateName))
  }

  const [errorAddress, setErrorAddress] = useState('')
  const [isFocusCompanyAddress, setIsFocusCompanyAddress] = useState(false)
  const onFocusCompanyAddress = () => {
    setIsFocusCompanyAddress(true)
    setShowFooter(false)
    setErrorAddress('')
  }
  const onBlurCompanyAddress = () => {
    setIsFocusCompanyAddress(false)
    setShowFooter(true)
    setErrorAddress(DataUtils.validateAddress(companyAddress) ? '' : t(LanguageType.validateAddress))
  }

  const [errorIncome, setErrorIncome] = useState('')
  const [isFocusIncome, setIsFocusIncome] = useState(false)
  const onFocusIncome = () => {
    setIsFocusIncome(true)
    setShowFooter(false)
    setErrorIncome('')
  }
  const onBlurIncome = () => {
    setIsFocusIncome(false)
    setShowFooter(true)
    setErrorIncome(DataUtils.containsOnlyDigits(income) ? '' : t(LanguageType.EnterNumberOnly))
  }

  const wayIncomeData = [
    {
      label: 'Online',
      value: '1',
    },
    {
      label: t(LanguageType.Cash),
      value: '2',
    },
  ]

  const [isFocusWayIncome, setIsFocusWayIncome] = useState(false)
  const [wayIncome, setWayIncome] = useState(wayIncomeData[0].value)

  const onFocusWayIncome = () => setIsFocusWayIncome(prevState => !prevState)
  const onChangeWayIncome = (item: DropDownItem) => setWayIncome(item.value)

  const [showFooter, setShowFooter] = useState(true)

  const [companyName, setCompanyName] = useState('')
  const [companyAddress, setCompanyAddress] = useState('')
  const [income, setIncome] = useState('')

  const onSubmit = () => {
    props.route.onTabChange(3, {
      career_id: Number(job),
      name_company: companyName,
      address_company: companyAddress,
      average_income: income,
      form_receiving_money: Number(wayIncome),
    })
  }
  const disabled =
    !job ||
    !companyName ||
    !companyAddress ||
    !income ||
    !!errorBusinessUnit ||
    !!errorAddress ||
    !!errorIncome

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        3/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.JobInfo as never)}
      </AppText>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}>
        <AppBlock pt={28}>
          <AppText size={16}>{t(LanguageType.Job as never)}</AppText>

          <Dropdown
            onFocus={onFocusJob}
            onBlur={onFocusJob}
            data={jobData}
            labelField="label"
            valueField="value"
            onChange={onChangeJob}
            style={isFocusJob ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={job}
            renderRightIcon={() => <IconArrowDown fill={isFocusJob ? light.primary_3 : light.black_01} />}
            placeholder={t(LanguageType.SelectJob as never) as string}
          />

          <AppTextInput
            label={t(LanguageType.BusinessUnitName as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusBusinessUnit ? styles.inputFocusStyle : styles.inputStyle}
            inputTextStyle={styles.inputTextStyle}
            onBlur={onBlurBusinessUnit}
            onFocus={onFocusBusinessUnit}
            placeholder={t(LanguageType.InputUnitName as never) as string}
            value={companyName}
            onChangeText={setCompanyName}
            errorMessage={errorBusinessUnit}
          />
          <AppTextInput
            label={t(LanguageType.CompanyAddress as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusCompanyAddress ? styles.inputFocusStyle : styles.inputStyle}
            inputTextStyle={styles.inputTextStyle}
            onBlur={onBlurCompanyAddress}
            onFocus={onFocusCompanyAddress}
            placeholder={t(LanguageType.InputAddress as never) as string}
            value={companyAddress}
            onChangeText={setCompanyAddress}
            errorMessage={errorAddress}
          />
          <AppTextInput
            label={t(LanguageType.AverageIncomeMonth as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusIncome ? styles.inputFocusStyle : styles.inputStyle}
            inputTextStyle={styles.inputTextStyle}
            onBlur={onBlurIncome}
            onFocus={onFocusIncome}
            placeholder={t(LanguageType.InputNumber as never) as string}
            rightComponent={
              <AppBlock row center>
                <AppBlock width={1} height={30} background={light.black_05} mr={8} />
                <AppText color={light.black_04} size={14}>
                  VNĐ
                </AppText>
              </AppBlock>
            }
            keyboardType={'number-pad'}
            value={income}
            onChangeText={setIncome}
            errorMessage={errorIncome}
          />

          <AppText size={16} mt={12}>
            {t(LanguageType.WayReceiveIncome as never)}
          </AppText>
          <Dropdown
            onFocus={onFocusWayIncome}
            onBlur={onFocusWayIncome}
            data={wayIncomeData}
            labelField="label"
            valueField="value"
            onChange={onChangeWayIncome}
            style={isFocusWayIncome ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={wayIncome}
            renderRightIcon={() => (
              <IconArrowDown fill={isFocusWayIncome ? light.primary_3 : light.black_01} />
            )}
            placeholder={t(LanguageType.SelectJob as never) as string}
          />
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        width={404}
        primary
        text={t(LanguageType.Continue as never) as string}
        textStyle={styles.confirmText}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
        // disabled={disabled}
      />
      {/* )} */}
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  label: {
    fontSize: 16,
    marginTop: appSize(12),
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
  confirmText: {
    fontSize: 16,
    fontWeight: '500',
  },
})

export default LoanOnlineTab3
