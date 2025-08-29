import {StyleSheet, TouchableOpacity} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppButton, {AppProcessingButton} from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import IconBack from 'assets/icon/IconBack'
import IconProcessing from 'assets/icon/IconProcessing'
import {useTranslation} from 'react-i18next'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import AppBlockAuth from './AppBlockAuth'
import {StackScreenProps} from '@react-navigation/stack'
import {AuthParams} from 'app/navigation/params'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import IconUser from 'assets/icon/IconUser'
import IconCodePhone from 'assets/icon/IconCodePhone'
import IconQuestion from 'assets/icon/IconQestion'
import ModalQuestionCode from 'app/component/modal/ModalQuestionCode'
import Successfully from 'app/animated/Successfully'
import IconArrowDown from 'assets/icon/IconArrowDown'
import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import moment from 'moment'
import {Dropdown} from 'react-native-element-dropdown'
import IconGender from 'assets/icon/IconGender'
import IconCalendar from 'assets/icon/IconCalender'
import useCheckResp from '@smileTech/utils/CheckResp'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import DataUtils from '@smileTech/utils/DataUtils'
import {useAddInfo} from 'app/api/auth/auth'

const InputInfoScreen = ({navigation, route}: StackScreenProps<AuthParams, 'InputInfoScreen'>) => {
  const {t} = useTranslation()
  const {top, bottom} = useSafeAreaInsets()
  const {mutate, isLoading} = useAddInfo()
  const {checkResponse} = useCheckResp()
  const {id} = route.params
  const [selectedBirthday, setSelectedBirthday] = useState<Date>()

  const [username, setUsername] = useState('')
  const [code, setCode] = useState('')
  const [errorName, setErrorName] = useState('')
  const [gender, setGender] = useState(null || '')

  const [isFocusName, setIsFocusName] = useState(false)
  const [isFocusCode, setIsFocusCode] = useState(false)
  const [isShowFooter, setIsShowFooter] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isFocusWard, setIsFocusWard] = useState(false)

  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)

  const dataSex = [
    {value: '1', label: 'Nam'},
    {value: '2', label: 'Nữ'},
    {value: '3', label: 'Khác'},
  ]

  const disabled = !username || !gender || !!errorName

  const validName = t('validName')
  const validNameLength = t('validNameLength')

  const ontoggleModal = () => setIsVisible(!isVisible)
  const showFooter = () => {
    setIsShowFooter(true)
  }
  const hideFooter = () => {
    setIsShowFooter(false)
  }
  const onFocusName = () => {
    hideFooter()
    setIsFocusName(true)
    setErrorName('')
  }
  const onBlurName = () => {
    showFooter()
    setIsFocusName(false)
    if (!username) {
      setErrorName(validName)
    } else if (username.length < 3) {
      setErrorName(validNameLength)
    }
  }
  const onFocusWard = () => {
    setIsFocusWard(!isFocusWard)
  }
  const onFocusCode = () => {
    hideFooter()
    setIsFocusCode(true)
  }
  const onBlurCode = () => {
    showFooter()
    setIsFocusCode(false)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onWard = (item: any) => {
    setGender(item.value)
  }
  // const getGender = () => {
  //   switch (gender) {
  //     case '1':
  //       return typeGender.MAN

  //     case '2':
  //       return typeGender.WOMAN

  //     default:
  //       return typeGender.OTHER
  //   }
  // }
  const onHandleUpdateInfo = () => {
    mutate(
      {
        full_name: username,
        dob: selectedBirthday || new Date(),
        gender: Number(gender),
        referral_code: code,
        id,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(checkResponse(succ))
            setIsSuccess(true)
          } else {
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      },
    )
    console.log(selectedBirthday)
  }
  const onOpenPickTime = () => {
    setIsVisiblePickTime(true)
  }
  const onClosePickTime = () => {
    setIsVisiblePickTime(false)
  }

  const onBack = () => {
    navigation.goBack()
  }
  const onLogin = () => {
    navigation.navigate('LoginScreen')
  }

  if (isSuccess) {
    return (
      <AppBlockAuth flex space="between">
        <AppBlock />
        <AppBlock center>
          <AppText size={21} weight="600" color={light.primary4}>
            {t(LanguageType.signUpSuccess)}
          </AppText>
          <Successfully />
          <AppText color={light.primary4} weight="500" ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
            {t(LanguageType.detailSuccessfulRegistration)}
          </AppText>
        </AppBlock>
        <AppButton
          primary
          onPress={onLogin}
          text={t(LanguageType.LoginNow) as string}
          width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
          mb={AppConstant.BOTTOM + bottom}
          height={44}
        />
      </AppBlockAuth>
    )
  }

  return (
    <AppBlockAuth flex space="between">
      <AppBlock row space="between" center pt={top} width={AppConstant.WIDTH_MARGIN_HORIZONTAL}>
        <TouchableOpacity style={styles.iconBackStyle} onPress={onBack}>
          <IconBack />
        </TouchableOpacity>
        <IconProcessing id="3" />
        <AppBlock style={styles.iconBackStyle} />
      </AppBlock>
      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        contentContainerStyle={styles.root}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        // extraHeight={AppConstant.IS_IOS ? appSize(10) : appSize(120)}
      >
        <AppBlock flex />
        <AppBlock center flex width={428}>
          <AppText size={21} weight="600" color={light.primary4}>
            {t(LanguageType.inputInfo)}
          </AppText>
          <AppText pv={16} color={light.primary4} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
            {t(LanguageType.detailInputInfo)}
          </AppText>

          <AppTextInput
            onFocus={onFocusName}
            onBlur={onBlurName}
            editable={!isLoading}
            label={t(LanguageType.fullName) as string}
            value={username}
            errorMessage={errorName}
            errorColor={light.danger}
            onChangeText={setUsername}
            placeholder={t(LanguageType.inputFullName) as string}
            containerStyle={styles.containerStyle}
            labelStyle={styles.labelStyle}
            inputStyle={isFocusName ? styles.inputFocus : styles.inputNoFocus}
            returnKeyType="next"
            textContentType="name"
            leftIcon={
              <IconUser
                style={{marginRight: appSize(10)}}
                stroke={isFocusName ? light.primary2 : undefined}
              />
            }
          />
          <TouchableOpacity onPress={onOpenPickTime} style={{width: appSize(428)}}>
            <AppTextInput
              onPressIn={onOpenPickTime}
              editable={false}
              label={t(LanguageType.Birthday) as string}
              value={moment(selectedBirthday).format('DD/MM/YYYY')}
              placeholder={t(LanguageType.Birthday) as string}
              labelStyle={styles.labelStyle}
              containerStyle={styles.containerStyle}
              inputStyle={styles.inputNoFocus}
              disabledStyle={{backgroundColor: light.white}}
              leftIcon={<IconCalendar style={{marginRight: appSize(10)}} stroke={light.black_04} />}
              rightIcon={<IconArrowDown fill={undefined} />}
              onPressRightIcon={onOpenPickTime}
            />
          </TouchableOpacity>
          <AppBlock mb={16}>
            <AppText>{t(LanguageType.Gender)}</AppText>
            <Dropdown
              onFocus={onFocusWard}
              onBlur={onFocusWard}
              style={isFocusWard ? styles.dropdownFocus : styles.dropdown}
              placeholderStyle={[styles.placeholderStyle]}
              selectedTextStyle={[styles.selectedTextStyle]}
              inputSearchStyle={[styles.inputSearchStyle]}
              iconStyle={styles.iconStyle}
              renderRightIcon={() => <IconArrowDown fill={isFocusWard ? light.primary2 : undefined} />}
              renderLeftIcon={() => <IconGender fill={isFocusWard ? light.primary2 : light.black_04} />}
              data={dataSex}
              // search
              // maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={t('Gender') as string}
              searchPlaceholder={t('Gender') as string}
              value={gender}
              onChange={onWard}
              containerStyle={styles.br12}
            />
          </AppBlock>

          <AppTextInput
            onFocus={onFocusCode}
            onBlur={onBlurCode}
            editable={!isLoading}
            // required
            label={t(LanguageType.introductionOptionCode) as string}
            value={code}
            onChangeText={setCode}
            placeholder={t(LanguageType.introductionCode) as string}
            returnKeyType="done"
            labelStyle={styles.labelStyle}
            containerStyle={styles.containerStyle}
            inputStyle={isFocusCode ? styles.inputFocus : styles.inputNoFocus}
            leftIcon={
              <IconCodePhone
                style={{marginRight: appSize(10)}}
                fill={isFocusCode ? light.primary2 : undefined}
              />
            }
            rightIcon={<IconQuestion />}
            onPressRightIcon={ontoggleModal}
            keyboardType={'number-pad'}
          />
        </AppBlock>
      </KeyboardAwareScrollView>
      {/* {isShowFooter ? ( */}
      <AppProcessingButton
        primary
        processing={isLoading}
        onPress={onHandleUpdateInfo}
        disabled={disabled}
        text={t(LanguageType.done) as string}
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        mb={AppConstant.BOTTOM + bottom}
        height={44}
      />
      {/* ) : null} */}
      <ModalQuestionCode isVisible={isVisible} onClose={ontoggleModal} />
      {isVisiblePickTime && (
        <ModalDatePicker
          display="calendar"
          selectedDate={selectedBirthday}
          setSelectedDate={setSelectedBirthday}
          isVisible={isVisiblePickTime}
          closeModalDatePicker={onClosePickTime}
          maximumDate={new Date()}
        />
      )}
    </AppBlockAuth>
  )
}

export default InputInfoScreen

const styles = StyleSheet.create({
  br12: {
    borderRadius: appSize(12),
  },
  root: {
    flexGrow: 1,
    alignItems: 'center',
  },
  iconBackStyle: {
    height: appSize(72),
    width: appSize(56),
    justifyContent: 'center',
    alignItems: 'center',
  },

  containerStyle: {marginBottom: appSize(12), paddingHorizontal: AppConstant.APP_ALIGNMENT_DEFAULT},
  labelStyle: {
    fontSize: 14,
    color: light.textLabel,
  },
  inputFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.primary2,
    height: appSize(56),
  },
  inputNoFocus: {
    backgroundColor: light.white,
    borderRadius: appSize(12),
    height: appSize(56),
    borderWidth: appSize(1),
    borderColor: light.borderInput,
  },
  dropdownFocus: {
    height: appSize(56),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#3883C9',
    marginTop: appSize(8),
  },
  dropdown: {
    height: appSize(56),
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
    marginLeft: appSize(12),
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 12,
    marginLeft: appSize(12),
    color: 'rgba(0,0,0,0.8)',
  },
  inputSearchStyle: {
    height: appSize(40),
    fontSize: 12,
    borderRadius: appSize(12),
  },
  iconStyle: {
    width: appSize(20),
    height: appSize(20),
  },
})
