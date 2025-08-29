import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'
import {jobData} from 'app/screen/loanScreen/tabs/LoanOnline.Tab3'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'
import {DropDownItem} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import FormStyles from '@smileTech/elements/form/FormStyles'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DateUtils from '@smileTech/utils/DateUtils'

const LoanQuickTab1 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  const [showFooter, setShowFooter] = useState(true)
  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)
  const [selectedBirthday, setSelectedBirthday] = useState<Date>(new Date())

  const onTogglePickTime = () => setIsVisiblePickTime(!isVisiblePickTime)

  const [isFocusName, setIsFocusName] = useState(false)
  const onFocusName = () => {
    setIsFocusName(true)
    setShowFooter(false)
  }
  const onBlurName = () => {
    setIsFocusName(false)
    setShowFooter(true)
  }

  const [isFocusCCCD, setIsFocusCCCD] = useState(false)
  const onFocusCCCD = () => {
    setIsFocusCCCD(true)
    setShowFooter(false)
  }
  const onBlurCCCD = () => {
    setIsFocusCCCD(false)
    setShowFooter(true)
  }

  const [isFocusAgency, setIsFocusAgency] = useState(false)
  const onFocusAgency = () => {
    setIsFocusAgency(true)
    setShowFooter(false)
  }
  const onBlurAgency = () => {
    setIsFocusAgency(false)
    setShowFooter(true)
  }

  const [isFocusJob, setIsFocusJob] = useState(false)
  const [job, setJob] = useState('')

  const onFocusJob = () => setIsFocusJob(prevState => !prevState)
  const onChangeJob = (item: DropDownItem) => setJob(item.value)

  const onSubmit = () =>
    props.route.onTabChange(1, {
      career_id: Number(job),
    })

  const disable = !job

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        1/3
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.PersonalInfo as never)}
      </AppText>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <AppBlock pt={28}>
          <AppTextInput
            required
            label={t(LanguageType.fullName as never) as string}
            placeholder={t(LanguageType.inputFullName as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusName ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusName}
            onBlur={onBlurName}
            editable={false}
            value={userInfo.full_name}
          />
          <AppTextInput
            required
            label={t(LanguageType.CCCDchip as never) as string}
            placeholder={t(LanguageType.InputCardNumber as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusCCCD ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusCCCD}
            onBlur={onBlurCCCD}
            editable={false}
            value={userInfo.certificate_identify}
          />
          <AppBlock height={12} />
          <ExpandButton
            label={t(LanguageType.LicenseDate as never) as string}
            placeholder={t(LanguageType.SelectDay as never) as string}
            onPress={onTogglePickTime}
            value={DateUtils.formatDate('DD/MM/YYYY', userInfo.date_range)}
            isFocus={isVisiblePickTime}
            disabled={true}
          />
          <AppTextInput
            required
            label={t(LanguageType.IssuedBy as never) as string}
            placeholder={t(LanguageType.InputAgency as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusAgency ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusAgency}
            onBlur={onBlurAgency}
            editable={false}
            value={userInfo.issued_by}
          />

          <AppText size={16} mt={10}>
            {t(LanguageType.Job)}
          </AppText>
          <Dropdown
            onFocus={onFocusJob}
            onBlur={onFocusJob}
            data={jobData}
            labelField="label"
            dropdownPosition="top"
            valueField="value"
            onChange={onChangeJob}
            style={isFocusJob ? FormStyles.dropdownFocus : FormStyles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={job}
            renderRightIcon={() => <IconArrowDown fill={isFocusJob ? light.primary_3 : light.black_01} />}
            placeholder={t(LanguageType.SelectJob as never) as string}
          />
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        mt={20}
        width={404}
        primary
        text={t(LanguageType.Continue as never) as string}
        textStyle={styles.confirmText}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
        disabled={disable}
      />
      {/* )} */}
      {isVisiblePickTime && (
        <ModalDatePicker
          selectedDate={selectedBirthday}
          setSelectedDate={setSelectedBirthday}
          isVisible={isVisiblePickTime}
          closeModalDatePicker={onTogglePickTime}
          maximumDate={new Date()}
        />
      )}
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    marginTop: appSize(12),
  },
  input: {
    borderRadius: appSize(12),
    height: 50,
    borderColor: light.black_05,
  },
  inputFocus: {
    borderRadius: appSize(12),
    height: 50,
    borderColor: light.primary_3,
  },
  inputText: {
    fontSize: 14,
  },
  confirmText: {
    fontSize: 16,
    fontWeight: '500',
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

export default LoanQuickTab1
