import React, {useRef, useState} from 'react'
import {StyleSheet} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {RouteProp} from '@react-navigation/native'
import {StackScreenProps} from '@react-navigation/stack'

import {useCreateAddress} from 'app/api/address/address'
import AppAddressComponent, {AddressType} from 'app/component/addressInput/AppAddressComponent'
import {ParamsRootNav} from 'app/navigation/params'
import {DropDownItem} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

const LoanOnlineTab2 = (
  props: StackScreenProps<ParamsRootNav> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route: RouteProp<any> & {
      onTabChange: (i: number, data?: object | null) => void
    }
  },
) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()

  const {mutate: createAddress} = useCreateAddress()

  const addressStatusData: DropDownItem[] = [
    {
      label: 'Sở hữu',
      value: 'Sở hữu',
    },
    {
      label: 'Thuê',
      value: 'Thuê',
    },
    {
      label: 'Ở nhờ',
      value: 'Ở nhờ',
    },
    {
      label: 'Sống với bố mẹ',
      value: 'Sống với bố mẹ',
    },
    {
      label: 'Doanh trại/Tập thể quân đội',
      value: 'Doanh trại/Tập thể quân đội',
    },
  ]
  const [isFocusAddressStatus, setIsFocusAddressStatus] = useState(false)
  const [addressStatus, setAddressStatus] = useState('')
  const [isAddressError, setIsAddressError] = useState(false)

  const onFocusAddressStatus = () => setIsFocusAddressStatus(prevState => !prevState)
  const onChangeAddressStatus = (item: DropDownItem) => setAddressStatus(item.value)

  const timeData: DropDownItem[] = [
    {
      label: '1 tháng - 4 tháng',
      value: '1 tháng - 4 tháng',
    },
    {
      label: '4 tháng - 1 năm',
      value: '4 tháng - 1 năm',
    },
    {
      label: '1 năm - 4 năm',
      value: '1 năm - 4 năm',
    },
  ]

  const [permanentAddress, setPermanentAddress] = useState<AddressType>()
  const _permanentAddress = useRef({
    city: {
      id: 0,
      name: '',
    },
    district: {
      id: 0,
      name: '',
    },
    ward: {
      id: 0,
      name: '',
    },
    details: '',
  })
  const [isFocusTime, setIsFocusTime] = useState(false)
  const [time, setTime] = useState('')

  const onFocusTime = () => setIsFocusTime(prevState => !prevState)
  const onChangeTime = (item: DropDownItem) => setTime(item.value)

  const onSubmit = () => {
    createAddress(
      {address_detail: permanentAddress},
      {
        onSuccess(res) {
          if (DataUtils.successfully(res)) {
            const address_id = res.data?.id || 0
            props.route.onTabChange(2, {address_id: address_id})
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

  const disabled =
    !permanentAddress?.ward.name || !permanentAddress?.detail || !addressStatus || !time || isAddressError

  return (
    <AppBlock style={styles.container}>
      <AppText color={light.primary_1} size={18} weight={'600'} mb={8}>
        2/6
      </AppText>
      <AppText color={light.primary_1} size={18} weight={'600'}>
        {t(LanguageType.ResidenceInformation as never)}
      </AppText>

      <KeyboardAwareScrollView
        keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}>
        <AppBlock pt={28}>
          <AppAddressComponent
            styleLabel={styles.size16}
            text={t(LanguageType.PermanentAddress)}
            dataAddress={_permanentAddress}
            onAddressChange={data => setPermanentAddress(data)}
            onError={err => setIsAddressError(err)}
          />
          <AppText size={16}>{t(LanguageType.StatusPermanentAddress as never)}</AppText>

          <Dropdown
            onFocus={onFocusAddressStatus}
            onBlur={onFocusAddressStatus}
            data={addressStatusData}
            labelField="label"
            valueField="value"
            onChange={onChangeAddressStatus}
            style={isFocusAddressStatus ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={addressStatus}
            renderRightIcon={() => (
              <IconArrowDown fill={isFocusAddressStatus ? light.primary_3 : light.black_01} />
            )}
            placeholder={t(LanguageType.Select)}
          />
          <AppText size={16} mt={12}>
            {t(LanguageType.CurrentAddressLivingTime as never)}
          </AppText>

          <Dropdown
            onFocus={onFocusTime}
            onBlur={onFocusTime}
            data={timeData}
            labelField="label"
            valueField="value"
            onChange={onChangeTime}
            style={isFocusTime ? styles.dropdownFocus : styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            itemTextStyle={styles.itemTextStyle}
            value={time}
            renderRightIcon={() => <IconArrowDown fill={isFocusTime ? light.primary_3 : light.black_01} />}
            placeholder={t(LanguageType.Select)}
          />
        </AppBlock>
      </KeyboardAwareScrollView>
      <AppProcessingButton
        width={404}
        primary
        text={t(LanguageType.Continue as never) as string}
        textStyle={styles.confirmText}
        mb={bottom + AppConstant.BOTTOM || 10}
        onPress={onSubmit}
        // disabled={disabled}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  size16: {
    fontSize: 16,
  },
  container: {
    flex: 1,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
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
})

export default LoanOnlineTab2
