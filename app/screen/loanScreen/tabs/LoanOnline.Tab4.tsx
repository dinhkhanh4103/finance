import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import {ParamsRootNav} from 'app/navigation/params'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils, {deepNullCheck} from '@smileTech/utils/DataUtils'

interface User {
  name: string
  relationship: string
  phoneNumber: string
  focusedField: string
}

const LoanOnlineTab4 = (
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
  const [users, setUsers] = useState<User[]>([
    {name: '', relationship: '', phoneNumber: '', focusedField: 'none'},
  ])
  const [phoneNumbers, setPhoneNumbers] = useState<string[]>([])

  const [errors, setErrors] = useState<string[]>([])
  const [errorsName, setErrorsName] = useState<string[]>([])
  // const [errorName, setErrorName] = useState('')

  const addUser = () => {
    setUsers([...users, {name: '', relationship: '', phoneNumber: '', focusedField: 'none'}])
  }
  const updateUser = (index: number, field: keyof User, value: string) => {
    const updatedUsers = [...users]
    updatedUsers[index][field] = value
    setUsers(updatedUsers)
  }

  const handleFieldFocus = (index: number, field: string) => {
    if (field !== 'relationShip') {
      setShowFooter(false)
    }

    const updatedUsers = users.map((user, i) => (i === index ? {...user, focusedField: field} : user))
    setUsers(updatedUsers)
  }
  const handleFieldBlur = () => {
    setShowFooter(true)

    const updatedUsers = users.map(user => ({...user, focusedField: 'none'}))
    setUsers(updatedUsers)
  }

  const handleNameBlur = (name: string, index: number) => {
    setShowFooter(true)

    // Thực hiện kiểm tra lỗi tên ở đây
    const isValidName = DataUtils.validateName(name)

    // Nếu tên không hợp lệ, cập nhật thông báo lỗi
    if (!isValidName) {
      const updatedErrors = [...errorsName]
      updatedErrors[index] = t(LanguageType.validateName)
      setErrorsName(updatedErrors)
    } else {
      const updatedErrors = [...errorsName]
      updatedErrors[index] = '' // Xóa thông báo lỗi nếu tên hợp lệ
      setErrorsName(updatedErrors)
    }
  }
  const handlePhoneNumberBlur = (phoneNumber: string, index: number) => {
    setShowFooter(true)

    // Thực hiện kiểm tra lỗi số điện thoại ở đây
    const isValidPhoneNumber = DataUtils.validPhone(phoneNumber)
    const isPhoneNumberDuplicate = phoneNumbers.includes(phoneNumber)

    // Nếu số điện thoại không hợp lệ, cập nhật thông báo lỗi
    if (!isValidPhoneNumber) {
      const updatedErrors = [...errors]
      updatedErrors[index] = 'Số điện thoại không hợp lệ'
      setErrors(updatedErrors)
    } else if (isPhoneNumberDuplicate) {
      const updatedErrors = [...errors]
      updatedErrors[index] = 'Số điện thoại đã tồn tại trong danh sách'
      setErrors(updatedErrors)
    } else {
      const updatedErrors = [...errors]
      updatedErrors[index] = '' // Xóa thông báo lỗi nếu số điện thoại hợp lệ và không trùng
      setErrors(updatedErrors)
      setPhoneNumbers([...phoneNumbers, phoneNumber])
    }
  }

  const relationShipData = [
    {
      label: 'Vợ/Chồng',
      value: '1',
    },
    {
      label: 'Bố',
      value: '2',
    },
    {
      label: 'Mẹ',
      value: '3',
    },
  ]

  const onSubmit = () => {
    const params = {
      contact_person_name_1: users[0].name,
      relationship_1: Number(users[0].relationship),
      contact_person_phone_number_1: users[0].phoneNumber,
      ...(users.length === 2 && {contact_person_name_2: users[1].name}),
      ...(users.length === 2 && {relationship_2: Number(users[1].relationship)}),
      ...(users.length === 2 && {contact_person_phone_number_2: users[1].phoneNumber}),
    }
    props.route.onTabChange(4, params)
  }

  const disabled =
    deepNullCheck(users) || errors.some(error => error !== '') || errorsName.some(error => error !== '')

  return (
    <AppBlock style={styles.container} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        4/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={16}>
        {t(LanguageType.ContactInfo as never)}
      </AppText>

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={styles.flexGrow}
        enableOnAndroid={true}
        // extraScrollHeight={150}
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        extraHeight={AppConstant.IS_IOS ? appSize(80) : appSize(200)}>
        {/* <Item onBlur={onBlurItem} onFocus={onFocusItem} /> */}
        {users.map((user, index) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const onChangeRelationShip = (item: any) => {
            updateUser(index, 'relationship', item.value)
          }
          return (
            <AppBlock key={index} style={styles.userContainer}>
              <AppText size={18}>{`${t(LanguageType.ContactPerson as never)} ${index + 1}`}</AppText>
              <AppTextInput
                label={t(LanguageType.fullName as never) as string}
                placeholder={t(LanguageType.InputName as never) as string}
                labelStyle={styles.label}
                inputStyle={user.focusedField === 'name' ? styles.inputFocusStyle : styles.inputStyle}
                inputTextStyle={styles.inputTextStyle}
                onFocus={() => handleFieldFocus(index, 'name')}
                onBlur={() => handleNameBlur(user.name, index)} // Kiểm tra lỗi khi onBlur
                value={user.name}
                errorMessage={errorsName[index] || ''}
                errorColor={light.danger}
                onChangeText={value => updateUser(index, 'name', value)}
              />
              <AppText size={16} mt={12}>
                {t(LanguageType.RelationshipWithYou as never)}
              </AppText>
              <Dropdown
                onFocus={() => handleFieldFocus(index, 'relationShip')}
                onBlur={handleFieldBlur}
                data={relationShipData}
                labelField="label"
                valueField="value"
                onChange={onChangeRelationShip}
                style={user.focusedField === 'relationShip' ? styles.dropdownFocus : styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                itemTextStyle={styles.itemTextStyle}
                value={user.relationship}
                renderRightIcon={() => (
                  <IconArrowDown
                    fill={user.focusedField === 'relationShip' ? light.primary_3 : light.black_01}
                  />
                )}
                placeholder={t(LanguageType.InputRelationship as never) as string}
              />

              <AppTextInput
                label={t(LanguageType.phoneNumber as never) as string}
                placeholder={t(LanguageType.InputPhone as never) as string}
                labelStyle={styles.label}
                inputStyle={user.focusedField === 'phone' ? styles.inputFocusStyle : styles.inputStyle}
                inputTextStyle={styles.inputTextStyle}
                onFocus={() => handleFieldFocus(index, 'phone')}
                // onBlur={handleFieldBlur}
                onBlur={() => handlePhoneNumberBlur(user.phoneNumber, index)} // Kiểm tra lỗi khi onBlur
                style={styles.input}
                keyboardType="phone-pad"
                value={user.phoneNumber}
                errorMessage={errors[index] || ''}
                errorColor={light.danger}
                onChangeText={value => updateUser(index, 'phoneNumber', value)}
              />
            </AppBlock>
          )
        })}

        {users.length === 1 ? (
          <TouchableOpacity onPress={addUser}>
            <AppBlock pv={16}>
              <AppText color={light.primary_1} weight={'600'} size={14}>{`+ ${t(
                LanguageType.AddRelationship as never,
              )}`}</AppText>
            </AppBlock>
          </TouchableOpacity>
        ) : null}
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
  flexGrow: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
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
  confirmText: {
    fontSize: 16,
    fontWeight: '500',
  },
  userContainer: {
    marginBottom: appSize(16),
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: appSize(8),
    marginBottom: appSize(8),
  },
})

export default LoanOnlineTab4
