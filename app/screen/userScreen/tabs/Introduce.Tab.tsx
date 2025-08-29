import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import moment from 'moment'

import ModalDatePicker from 'app/component/modal/ModalDatePicker'
import {ParamsRootNav} from 'app/navigation/params'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import IconCalendar from 'assets/icon/IconCalender'
import IconGender from 'assets/icon/IconGender'

const IntroduceTab = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {bottom} = useSafeAreaInsets()
  const {t} = useTranslation()

  const [isVisiblePickTime, setIsVisiblePickTime] = useState(false)
  const [selectedBirthday, setSelectedBirthday] = useState<Date>(new Date())
  const [gender, setGender] = useState('')

  const [isFocusWard, setIsFocusWard] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const dataSex = [
    {value: '1', label: 'Nam'},
    {value: '2', label: 'Nữ'},
    {value: '3', label: 'Khác'},
  ]
  const onTogglePickTime = () => {
    setIsVisiblePickTime(!isVisiblePickTime)
  }
  const ontoggleModal = () => setIsVisible(!isVisible)

  const onFocusWard = () => {
    setIsFocusWard(!isFocusWard)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onWard = (item: any) => {
    setGender(item.value)
  }
  const onSubmit = () => {
    props.route.onTabChange(1, null)
  }
  return (
    <AppBlock style={styles.container}>
      <AppBlock flex>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          1/3
        </AppText>
        <AppText size={20} weight={'600'} color={light.primary_1} mb={8}>
          {t(LanguageType.Introduce as never) as string}
        </AppText>

        <TouchableOpacity onPress={onTogglePickTime}>
          <AppTextInput
            onPressIn={onTogglePickTime}
            editable={false}
            label={t(LanguageType.Birthday) as string}
            value={moment(selectedBirthday).format('DD/MM/YYYY')}
            placeholder={t(LanguageType.Birthday) as string}
            labelStyle={styles.labelStyle}
            containerStyle={styles.containerStyle}
            inputStyle={isVisiblePickTime ? styles.inputFocus : styles.inputNoFocus}
            disabledStyle={{backgroundColor: light.white}}
            leftIcon={
              <IconCalendar
                style={{marginRight: appSize(10)}}
                stroke={isVisiblePickTime ? light.primary2 : light.black_04}
              />
            }
            rightIcon={<IconArrowDown fill={isVisiblePickTime ? light.primary2 : undefined} />}
            onPressRightIcon={ontoggleModal}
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
      </AppBlock>

      <AppProcessingButton
        primary
        width={404}
        text={t(LanguageType.Continue as never) as string}
        textStyle={styles.submitText}
        height={44}
        onPress={onSubmit}
        mb={AppConstant.BOTTOM + bottom || 10}
        disabled={!gender}
      />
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
    paddingVertical: 0,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  containerStyle: {marginBottom: appSize(12)},

  labelStyle: {
    fontSize: 14,
    color: light.textLabel,
  },
  submitText: {
    fontWeight: '600',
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
    borderColor: light.primary_3,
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
    marginLeft: appSize(0),
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 14,
    marginLeft: appSize(0),
    color: light.primary_4,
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
  br12: {
    borderRadius: appSize(12),
  },
})

export default IntroduceTab
