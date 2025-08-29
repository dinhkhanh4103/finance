import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import {ParamsRootNav} from 'app/navigation/params'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DateUtils from '@smileTech/utils/DateUtils'
import DataUtils from '@smileTech/utils/DataUtils'

const LoanOnlineTab1 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const [showFooter, setShowFooter] = useState(true)
  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)
  const [selectedBirthday, setSelectedBirthday] = useState<Date>(new Date())

  const [name, setName] = useState('')
  const [CCCD, setCCCD] = useState('')
  const [agency, setAgency] = useState('')

  const [errorName, setErrorName] = useState('')
  const [errorCCCD, setErrorCCCD] = useState('')
  const [errorAgency, setErrorAgency] = useState('')

  const onTogglePickTime = () => setIsVisiblePickTime(!isVisiblePickTime)

  const [isFocusName, setIsFocusName] = useState(false)
  const onFocusName = () => {
    setIsFocusName(true)
    setShowFooter(false)
    setErrorName('')
  }
  const onBlurName = () => {
    setIsFocusName(false)
    setShowFooter(true)
    setErrorName(DataUtils.validateName(name) ? '' : t(LanguageType.validateName))
  }

  const [isFocusCCCD, setIsFocusCCCD] = useState(false)
  const onFocusCCCD = () => {
    setIsFocusCCCD(true)
    setShowFooter(false)
    setErrorCCCD('')
  }
  const onBlurCCCD = () => {
    setIsFocusCCCD(false)
    setShowFooter(true)
    setErrorCCCD(CCCD.length === 9 || CCCD.length === 12 ? '' : t(LanguageType.validateCMND))
  }

  const [isFocusAgency, setIsFocusAgency] = useState(false)
  const onFocusAgency = () => {
    setIsFocusAgency(true)
    setShowFooter(false)
    setErrorAgency('')
  }
  const onBlurAgency = () => {
    setIsFocusAgency(false)
    setShowFooter(true)
    setErrorAgency(DataUtils.validateAddress(agency) ? '' : t(LanguageType.validateSpecialCharacter))
  }

  const onSubmit = () => props.route.onTabChange(1, {name, CCCD, agency})

  const disabled = !name || !CCCD || !agency || !!errorName || !!errorCCCD || !!errorAgency

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        1/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.PersonalInfo as never)}
      </AppText>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}>
        <AppBlock pt={28}>
          <AppTextInput
            label={t(LanguageType.fullName as never) as string}
            placeholder={t(LanguageType.inputFullName as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusName ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusName}
            onBlur={onBlurName}
            value={name}
            onChangeText={setName}
            errorMessage={errorName}
          />
          <AppTextInput
            label={t(LanguageType.CCCD as never) as string}
            placeholder={t(LanguageType.InputCardNumber as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusCCCD ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusCCCD}
            onBlur={onBlurCCCD}
            value={CCCD}
            onChangeText={setCCCD}
            keyboardType={'number-pad'}
            errorMessage={errorCCCD}
          />
          <AppBlock height={12} />
          <ExpandButton
            label={t(LanguageType.LicenseDate as never) as string}
            placeholder={t(LanguageType.SelectDay as never) as string}
            onPress={onTogglePickTime}
            value={DateUtils.formatDate('DD/MM/YYYY', selectedBirthday)}
            isFocus={isVisiblePickTime}
          />
          <AppTextInput
            label={t(LanguageType.IssuedBy as never) as string}
            placeholder={t(LanguageType.InputAgency as never) as string}
            labelStyle={styles.label}
            inputStyle={isFocusAgency ? styles.inputFocus : styles.input}
            inputTextStyle={styles.inputText}
            onFocus={onFocusAgency}
            onBlur={onBlurAgency}
            value={agency}
            onChangeText={setAgency}
            errorMessage={errorAgency}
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
})

export default LoanOnlineTab1
