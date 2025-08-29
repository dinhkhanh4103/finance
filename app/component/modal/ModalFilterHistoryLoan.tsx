import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import {QueryHistoryLoan} from 'app/screen/historyScreen/tabs/HistoryLoan.Tab'
import {loanStatus} from 'app/type'
import IconClose from 'assets/icon/IconClose'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  setParamsPrev: React.Dispatch<React.SetStateAction<QueryHistoryLoan>>
}
const ModalFilterHistoryLoan = ({setParamsPrev, isVisible, onClose}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const [selectStatus, setSelectStatus] = useState<number[]>([])
  const [timeFrom, setTimeFrom] = useState('')
  const [timeTo, setTimeTo] = useState('')
  const [loanAmountFrom, setLoanAmountFrom] = useState('')
  const [loanAmountTo, setLoanAmountTo] = useState('')

  const onSelectPrice = (a: loanStatus) => {
    const index = selectStatus.indexOf(a)

    if (index !== -1) {
      const updatedSelectStatus = [...selectStatus]
      updatedSelectStatus.splice(index, 1)
      setSelectStatus(updatedSelectStatus)
    } else {
      setSelectStatus([...selectStatus, a])
    }
  }
  const onFilter = () => {
    const status = selectStatus.join(',')
    setParamsPrev({
      loan_amount: `${loanAmountFrom || 0}-${loanAmountTo || 100000000000}`,
      time_loan: `${timeFrom || 0}-${timeTo || 100}`,
      status: selectStatus.includes(loanStatus.Wait_for_approval) ? status + ',0' : status,
    })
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
      <AppBlock background={light.white} style={styles.root}>
        <TouchableOpacity onPress={onClose} style={styles.buttonHeader}>
          <AppBlock width={24} />
          <AppText weight="600" size={18}>
            {t(LanguageType.Filter)}
          </AppText>
          <IconClose width={24} />
        </TouchableOpacity>
        <KeyboardAwareScrollView
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          style={styles.contentModal}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <AppText weight="600" size={16} mb={10}>
            {t(LanguageType.Status)}
          </AppText>
          <AppBlock row center>
            <OptionButton
              selected={selectStatus.includes(loanStatus.Wait_for_approval)}
              onPress={() => onSelectPrice(loanStatus.Wait_for_approval)}
              title={t(LanguageType.WaitForApproval)}
            />
            <OptionButton
              selected={selectStatus.includes(loanStatus.Paying)}
              onPress={() => onSelectPrice(loanStatus.Paying)}
              title={t(LanguageType.Paying)}
            />
            <OptionButton
              selected={selectStatus.includes(loanStatus.Completed)}
              onPress={() => onSelectPrice(loanStatus.Completed)}
              title={t(LanguageType.Completed)}
            />
          </AppBlock>

          <AppText weight="600" size={16} mt={16}>
            {t(LanguageType.Duration)}
          </AppText>
          <AppBlock row center space={'between'}>
            <AppTextInput
              containerStyle={styles.inputTime}
              label={t(LanguageType.From)}
              labelStyle={styles.labelInput}
              placeholder={`1 ${t(LanguageType.Month)}`}
              value={timeFrom}
              onChangeText={setTimeFrom}
              keyboardType={'number-pad'}
            />
            <AppTextInput
              containerStyle={styles.inputTime}
              label={t(LanguageType.To)}
              labelStyle={styles.labelInput}
              placeholder={`16 ${t(LanguageType.Month)}`}
              value={timeTo}
              onChangeText={setTimeTo}
              keyboardType={'number-pad'}
            />
          </AppBlock>

          <AppText weight="600" size={16} mb={10} mt={16}>
            {t(LanguageType.Loan)}
          </AppText>
          <AppTextInput
            label={t(LanguageType.From)}
            labelStyle={styles.labelInput}
            placeholder={'1.000.000'}
            rightComponent={
              <AppBlock row center>
                <AppBlock width={1} height={30} background={light.black_05} mr={8} />
                <AppText color={light.black_04} size={14}>
                  VNĐ
                </AppText>
              </AppBlock>
            }
            value={loanAmountFrom}
            onChangeText={setLoanAmountFrom}
            keyboardType={'number-pad'}
          />
          <AppTextInput
            label={t(LanguageType.To)}
            labelStyle={styles.labelInput}
            placeholder={'185.000.000'}
            rightComponent={
              <AppBlock row center>
                <AppBlock width={1} height={30} background={light.black_05} mr={8} />
                <AppText color={light.black_04} size={14}>
                  VNĐ
                </AppText>
              </AppBlock>
            }
            value={loanAmountTo}
            onChangeText={setLoanAmountTo}
            keyboardType={'number-pad'}
          />
          <AppBlock height={50} />
        </KeyboardAwareScrollView>
        <AppButton
          primary
          onPress={onFilter}
          text={t(LanguageType.Apply) as string}
          width={404}
          height={44}
          mb={AppConstant.BOTTOM + bottom || 10}
          // confirm
          //   textStyle={styles.textButton}
        />
      </AppBlock>
    </ReactNativeModal>
  )
}

type OptionButtonProps = {
  selected: boolean
  onPress: () => void
  title: string
}

const OptionButton = ({selected, onPress, title}: OptionButtonProps) => (
  <TouchableOpacity
    style={[selected ? styles.buttonFocus : styles.buttonNoFocus, styles.button]}
    onPress={onPress}>
    <AppText color={selected ? light.white : light.primary4}>{title}</AppText>
  </TouchableOpacity>
)

export default ModalFilterHistoryLoan

const styles = StyleSheet.create({
  button: {
    height: appSize(42),
    borderRadius: appSize(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: appSize(12),
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
  },
  buttonNoFocus: {
    // width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL / 2 - 10),
    borderWidth: appSize(1),
    borderColor: light.black_06,
  },
  buttonFocus: {
    // width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL / 2 - 10),
    backgroundColor: light.primary,
  },
  contentModal: {
    paddingVertical: appSize(16),
    paddingHorizontal: appSize(12),
  },
  buttonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: appSize(16),
    paddingHorizontal: appSize(12),
    borderBottomWidth: 0.3,
    borderBottomColor: light.borderInput,
  },
  root: {
    height: AppConstant.HEIGHT * 0.8,
    width: AppConstant.WIDTH,
    borderTopLeftRadius: appSize(24),
    borderTopRightRadius: appSize(24),
  },
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  inputTime: {
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL / 2 - 6),
  },
  labelInput: {
    fontSize: 15,
    marginTop: appSize(12),
  },
})
