import React, {useEffect, useRef, useState} from 'react'
import {StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Dropdown} from 'react-native-element-dropdown'
import {useTranslation} from 'react-i18next'

import {useGetAllCity, useGetDistrict, useGetWard} from 'app/api/auth/auth'
import {dataCityType} from 'app/type'
import IconArrowDown from 'assets/icon/IconArrowDown'

import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import FormStyles from '@smileTech/elements/form/FormStyles'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import HandleLoading from '../modal/HandleLoading'

export type AddressType = {
  city: {
    id: number
    name: string
  }
  district: {
    id: number
    name: string
  }
  ward: {
    id: number
    name: string
  }
  detail?: string
}
export type AppAddressComponentType = {
  containerStyle?: StyleProp<ViewStyle>
  styleLabel?: StyleProp<TextStyle>
  dataUser?: AddressType
  // onAddressChange?: AddressType
  onAddressChange?: (address: AddressType) => void | undefined
  fontSize?: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataAddress: any
  text?: string
  onError?: (isError: boolean) => void
}
export default function AppAddressComponent(props: AppAddressComponentType) {
  const {fontSize, dataAddress, dataUser} = props
  const {t} = useTranslation()
  const [isFocusProvince, setIsFocusProvince] = useState(false)
  const [isFocusDistrict, setIsFocusDistrict] = useState(false)
  const [isFocusWard, setIsFocusWard] = useState(false)
  const [isFocusNumberHome, setIsFocusNumberHome] = useState(false)
  const [province, setProvince] = useState({
    value: dataUser?.city.id.toString() ?? '',
    label: dataUser?.city.name ?? '',
  })
  const [district, setDistrict] = useState({
    value: dataUser?.district.id.toString() ?? '',
    label: dataUser?.district.name ?? '',
  })

  const [isError, setIsError] = useState(false)

  const [ward, setWard] = useState({
    value: dataUser?.ward.id.toString() ?? '',
    label: dataUser?.ward.name ?? '',
  })
  const [details, setDetails] = useState(dataUser?.detail ?? '')
  const dataCity = useRef<dataCityType[]>([])
  const dataDistrict = useRef<dataCityType[]>([])
  const dataWard = useRef<dataCityType[]>([])
  const {data, refetch, isLoading} = useGetAllCity()
  const {data: data2} = useGetDistrict({
    province_id: province?.value || 268,
  })
  const {data: data3} = useGetWard({
    district_id: district?.value || 1482,
  })
  useEffect(() => {
    if (data && data?.data) {
      const tmp = data?.data?.map(item => ({
        label: item.name,
        value: item.id.toString(),
      }))
      dataCity.current = tmp
    } else {
      refetch()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  useEffect(() => {
    if (data2 && data2?.data) {
      const tmp = data2?.data?.map(item => ({
        label: item.name,
        value: item.id.toString(),
      }))
      dataDistrict.current = tmp
    }
  }, [data2])

  useEffect(() => {
    if (data3 && data3?.data) {
      const tmp = data3?.data?.map(item => ({
        label: item.name,
        value: item.id.toString(),
      }))
      dataWard.current = tmp
    }
  }, [data3])

  const onFocusProvince = () => {
    setIsFocusProvince(!isFocusProvince)
    // setDistrict({value: '', label: ''})
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onProvince = (item: any) => {
    dataAddress.current.city.id = item.value
    dataAddress.current.city.name = item.label
    setProvince(item)
  }
  const onFocusDistrict = () => {
    setIsFocusDistrict(!isFocusDistrict)
    // setWard({value: '', label: ''})
  }
  const onFocusWard = () => {
    setIsFocusWard(!isFocusWard)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onDistrict = (item: any) => {
    dataAddress.current.district.id = item.value
    dataAddress.current.district.name = item.label
    setDistrict(item)
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onWard = (item: any) => {
    dataAddress.current.ward.id = item.value
    dataAddress.current.ward.name = item.label
    setWard(item)
  }
  const onFocusNumberHome = () => {
    setIsFocusNumberHome(!isFocusNumberHome)
  }
  const onNumberHomeChange = (text: string) => {
    setDetails(text)
    dataAddress.current.details = text
  }
  useEffect(() => {
    if (props.onAddressChange) {
      // props.onAddressChange = dataAddress.current
      props.onAddressChange({
        city: {id: Number(province?.value), name: province?.label},
        district: {id: Number(district?.value), name: district?.label},
        ward: {id: Number(ward?.value), name: ward?.label},
        detail: details,
      })
    }
    const _isError = !DataUtils.validateAddress(details)
    setIsError(_isError)
    if (props.onError) {
      props.onError(_isError)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [province, district, ward, details])

  return (
    <AppBlock style={[styles.container, props.containerStyle]}>
      <AppText style={props.styleLabel}>{props.text ?? t(LanguageType.CurrentAddress)}</AppText>
      <Dropdown
        onFocus={onFocusProvince}
        onBlur={onFocusProvince}
        style={isFocusProvince ? styles.dropdownFocus : styles.dropdown}
        placeholderStyle={[styles.placeholderStyle, fontSize ? {fontSize} : {}]}
        selectedTextStyle={[styles.selectedTextStyle, fontSize ? {fontSize} : {}]}
        inputSearchStyle={[styles.inputSearchStyle, fontSize ? {fontSize} : {}]}
        itemTextStyle={styles.itemTextStyle}
        iconStyle={styles.iconStyle}
        data={dataCity.current}
        search
        // maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={t('ProvinceCity') as string}
        searchPlaceholder={t('search') as string}
        value={province.value}
        onChange={onProvince}
        renderRightIcon={() => <IconArrowDown fill={light.black_01} />}
      />
      <Dropdown
        disable={!province.value}
        onFocus={onFocusDistrict}
        onBlur={onFocusDistrict}
        style={isFocusDistrict ? styles.dropdownFocus : styles.dropdown}
        placeholderStyle={[styles.placeholderStyle, fontSize ? {fontSize} : {}]}
        selectedTextStyle={[styles.selectedTextStyle, fontSize ? {fontSize} : {}]}
        inputSearchStyle={[styles.inputSearchStyle, fontSize ? {fontSize} : {}]}
        itemTextStyle={styles.itemTextStyle}
        iconStyle={styles.iconStyle}
        data={dataDistrict.current}
        search
        // maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={t('DistrictDistrict') as string}
        searchPlaceholder={t('search') as string}
        value={district.value}
        onChange={onDistrict}
        renderRightIcon={() => <IconArrowDown fill={light.black_01} />}
      />
      <Dropdown
        disable={!district.value}
        onFocus={onFocusWard}
        onBlur={onFocusWard}
        style={isFocusWard ? styles.dropdownFocus : styles.dropdown}
        placeholderStyle={[styles.placeholderStyle, fontSize ? {fontSize} : {}]}
        selectedTextStyle={[styles.selectedTextStyle, fontSize ? {fontSize} : {}]}
        inputSearchStyle={[styles.inputSearchStyle, fontSize ? {fontSize} : {}]}
        itemTextStyle={styles.itemTextStyle}
        iconStyle={styles.iconStyle}
        data={dataWard.current}
        search
        // maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={t('WardsWards') as string}
        searchPlaceholder={t('search') as string}
        value={ward.value}
        onChange={onWard}
        renderRightIcon={() => <IconArrowDown fill={light.black_01} />}
      />
      <AppTextInput
        value={details}
        onFocus={onFocusNumberHome}
        onBlur={onFocusNumberHome}
        onChangeText={onNumberHomeChange}
        placeholder={t(LanguageType.SpecificAddress) as string}
        containerStyle={styles.containerStyle}
        inputStyle={isFocusNumberHome ? styles.inputFocus : styles.inputNoFocus}
        inputTextStyle={styles.inputTextStyle}
        placeholderTextColor={'#A3A3A3'}
        returnKeyType="next"
      />
      {isError ? (
        <AppText style={[FormStyles.helperTxt, styles.errorText]}>{t(LanguageType.validateAddress)}</AppText>
      ) : null}
      <HandleLoading isVisible={isLoading} />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: appSize(12),
  },
  dropdown: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
  dropdownFocus: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#3883C9',
    marginTop: appSize(8),
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#A3A3A3',
  },
  selectedTextStyle: {
    fontSize: 13,
    color: 'rgba(0,0,0,0.8)',
  },
  inputSearchStyle: {
    height: appSize(40),
    fontSize: 12,
    paddingVertical: 0,
  },
  iconStyle: {
    width: appSize(20),
    height: appSize(20),
  },
  containerStyle: {marginBottom: appSize(12)},
  inputFocus: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#3883C9',
    marginTop: appSize(8),
  },
  inputNoFocus: {
    height: appSize(48),
    backgroundColor: 'white',
    borderRadius: appSize(12),
    padding: appSize(16),
    borderWidth: appSize(1),
    borderColor: '#C2C2C2',
    marginTop: appSize(8),
  },
  itemTextStyle: {
    color: light.black_01,
  },
  inputTextStyle: {
    fontSize: 13,
  },
  errorText: {
    marginTop: -10,
    marginBottom: 5,
  },
})
