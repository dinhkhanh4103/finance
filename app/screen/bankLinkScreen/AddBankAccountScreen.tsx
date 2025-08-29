import React, {useState} from 'react'
import {StyleSheet} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import moment from 'moment/moment'

import AppHeader from 'app/component/header/AppHeader'
import ModalConfirmBankLink from 'app/component/modal/ModalConfirmBankLink'
import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import {ParamsRootNav} from 'app/navigation/params'
import ExpandButton from 'app/screen/userScreen/components/ExpandButton'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const AddBankAccountScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const [showFooter, setShowFooter] = useState(true)
  const [cardNumber, setCardNumber] = useState('')
  const [owner, setOwner] = useState('')
  const [cvv, setCvv] = useState('')
  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)
  const [selectedCardDate, setSelectedCardDate] = useState<Date>(new Date())

  const [showConfirmModal, setShowConfirmModal] = useState(false)

  const [isFocusNumber, setIsFocusNumber] = useState(false)
  const [isFocusOwner, setIsFocusOwner] = useState(false)
  const [isFocusCVV, setIsFocusCVV] = useState(false)

  const onFocus = () => setShowFooter(false)

  const onBlur = () => setShowFooter(true)

  const onFocusNumber = () => {
    onFocus()
    setIsFocusNumber(true)
  }

  const onBlurNumber = () => {
    onBlur()
    setIsFocusNumber(false)
  }

  const onFocusOwner = () => {
    onFocus()
    setIsFocusOwner(true)
  }

  const onBlurOwner = () => {
    onBlur()
    setIsFocusOwner(false)
    setOwner(prevState => prevState.toUpperCase())
  }

  const onFocusCVV = () => {
    onFocus()
    setIsFocusCVV(true)
  }

  const onBlurCVV = () => {
    onBlur()
    setIsFocusCVV(false)
  }

  const onTogglePickTime = () => {
    setIsVisiblePickTime(!isVisiblePickTime)
  }

  const onToggleConfirmModal = () => {
    setShowConfirmModal(!showConfirmModal)
  }

  const onConfirm = () => {
    navigate('BankOTPScreen')
  }

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.AddAccount as never) as string} />

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        contentContainerStyle={styles.scrollView}
        keyboardShouldPersistTaps="handled">
        <AppTextInput
          label={t(LanguageType.CardNumber as never) as string}
          labelStyle={styles.label}
          placeholder={t(LanguageType.InputCardNumber as never) as string}
          value={cardNumber}
          onChangeText={setCardNumber}
          onFocus={onFocusNumber}
          onBlur={onBlurNumber}
          inputTextStyle={styles.inputTextStyle}
          inputStyle={isFocusNumber ? styles.inputFocusStyle : styles.inputStyle}
        />
        <AppTextInput
          label={t(LanguageType.AccountName as never) as string}
          labelStyle={styles.label}
          placeholder={t(LanguageType.AccountName as never) as string}
          value={owner}
          onChangeText={setOwner}
          onFocus={onFocusOwner}
          onBlur={onBlurOwner}
          inputTextStyle={styles.inputTextStyle}
          inputStyle={isFocusOwner ? styles.inputFocusStyle : styles.inputStyle}
        />

        <AppBlock row space={'between'}>
          <AppBlock flex>
            <ExpandButton
              label={t(LanguageType.Expires as never) as string}
              value={moment(selectedCardDate).format('DD/MM/YYYY')}
              onPress={onTogglePickTime}
            />
          </AppBlock>
          <AppBlock width={12} />
          <AppBlock flex>
            <AppTextInput
              label={'CVV'}
              labelStyle={styles.label}
              placeholder={t(LanguageType.InputCVV as never) as string}
              value={cvv}
              onChangeText={setCvv}
              onFocus={onFocusCVV}
              onBlur={onBlurCVV}
              inputTextStyle={styles.inputTextStyle}
              inputStyle={isFocusCVV ? styles.inputFocusStyle : styles.inputStyle}
            />
          </AppBlock>
        </AppBlock>
      </KeyboardAwareScrollView>

      {/* {showFooter && ( */}
      <AppProcessingButton
        width={400}
        primary
        text={t(LanguageType.Link as never) as string}
        mb={AppConstant.BOTTOM + bottom || 10}
        onPress={onToggleConfirmModal}
      />
      {/* )} */}
      {isVisiblePickTime && (
        <ModalDatePicker
          selectedDate={selectedCardDate}
          setSelectedDate={setSelectedCardDate}
          isVisible={isVisiblePickTime}
          closeModalDatePicker={onTogglePickTime}
          maximumDate={new Date()}
        />
      )}

      <ModalConfirmBankLink
        isVisible={showConfirmModal}
        onClose={onToggleConfirmModal}
        onConfirm={onConfirm}
        owner={owner}
        cardNumber={cardNumber}
        selectedCardDate={selectedCardDate}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  label: {
    fontSize: 16,
  },
  inputStyle: {
    height: appSize(55),
    borderRadius: appSize(12),
    marginBottom: appSize(16),
  },
  inputFocusStyle: {
    height: appSize(55),
    borderRadius: appSize(12),
    marginBottom: appSize(16),
    borderColor: light.primary_1,
  },
  inputTextStyle: {
    fontSize: 14,
  },
})

export default AddBankAccountScreen
