import React, {useEffect, useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import ButtonFilter from './ButtonFilter'
import {TypeParamsCar} from 'app/api/auth/auth.type'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {StyleSheet, TouchableOpacity} from 'react-native'
import AppText from '@smileTech/elements/AppText'
import {enumNumber, enumPrice} from 'app/type'
import IconRemove from 'assets/icon/IconRemove'
import DataUtils from '@smileTech/utils/DataUtils'
import TopCarPaging from './TopCarPaging'

const TopCarScreen = ({route}: StackScreenProps<ParamsRootNav, 'TopCarScreen'>) => {
  const {t} = useTranslation()

  const [inputValue, setInputValue] = useState('')
  const [paramsPrev, setParamsPrev] = useState<TypeParamsCar>({})
  const handleInputChange = (text: string) => {
    setInputValue(text)
  }
  const button = (text?: string | undefined, onPress?: () => void) => {
    if (!text) {
      return null
    } else {
      return (
        <TouchableOpacity style={styles.button} onPress={onPress} key={text}>
          <IconRemove style={styles.iconClose} />
          <AppText>{text}</AppText>
        </TouchableOpacity>
      )
    }
  }

  useEffect(() => {
    const mSetTimeout = setTimeout(() => {
      if (!inputValue || inputValue === '') {
        setParamsPrev(prevParams => ({...prevParams, name: ''}))
      } else {
        setParamsPrev(prevParams => ({...prevParams, name: inputValue}))
      }
    }, 500)
    return () => {
      clearTimeout(mSetTimeout)
    }
  }, [inputValue])
  useEffect(() => {
    if (route?.params?.type) {
      setParamsPrev(prevParams => ({...prevParams, type: route.params?.type}))
    }
  }, [route?.params?.type])
  const textPrice = () => {
    switch (paramsPrev.price_product) {
      case enumPrice.LOW_TO_HIGH:
        return t(LanguageType.LowToHigh)
      case enumPrice.HIGH_TO_LOW:
        return t(LanguageType.HighToLow)
      default:
        return undefined
    }
  }
  const textTypeCar = () => {
    switch (paramsPrev.type_car) {
      case enumNumber.AUTO:
        return t(LanguageType.AutomaticNumber)
      case enumNumber.FLOOR:
        return t(LanguageType.FloorNumber)
      default:
        return undefined
    }
  }
  const onRemovePrice = () => {
    setParamsPrev(i => ({...i, price_product: undefined}))
  }
  const onRemoveTypeCar = () => {
    setParamsPrev(i => ({...i, type_car: undefined}))
  }
  const onRemovePriceCar = () => {
    setParamsPrev(i => ({...i, price: undefined}))
  }
  const onRemoveOdo = () => {
    setParamsPrev(i => ({...i, odo: undefined}))
  }
  const onRemoveLocal = (id: string) => {
    console.log('xóa địa điểm: ', id, typeof id)

    // Chuyển chuỗi thành mảng bằng cách tách nó bằng dấu phẩy ","
    const stringArray = paramsPrev.location_id?.split(',')

    // Sử dụng filter để loại bỏ số 2 khỏi mảng
    const filteredArray = stringArray?.filter(item => item !== id)

    // Chuyển mảng đã lọc thành chuỗi bằng cách nối lại các phần tử với dấu phẩy ","
    const resultString = filteredArray?.join(',')
    console.log('kết quả sau xóa địa điểm: ', stringArray, filteredArray, resultString, paramsPrev)

    setParamsPrev(i => ({...i, location_id: resultString}))
  }
  const onRemoveCar = (id: string) => {
    console.log('xóa hãng xe : ', id)

    // Chuyển chuỗi thành mảng bằng cách tách nó bằng dấu phẩy ","
    const stringArray = paramsPrev.category_id?.split(',')

    // Sử dụng filter để loại bỏ số 2 khỏi mảng
    const filteredArray = stringArray?.filter(item => item !== id)

    // Chuyển mảng đã lọc thành chuỗi bằng cách nối lại các phần tử với dấu phẩy ","
    const resultString = filteredArray?.join(',')

    setParamsPrev(i => ({...i, category_id: resultString}))
    console.log('kết quả sau xóa hãng xe: ', resultString, paramsPrev)
  }
  console.log('paramsPrev: ', paramsPrev)

  return (
    <AppBlock flex background={light.white} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppHeader title={t(LanguageType.hotCar)} />
      <AppBlock row center space="between">
        <AppInputSearch
          stroke={light.primary}
          right
          width={368}
          value={inputValue}
          onChangeText={handleInputChange}
        />
        <ButtonFilter setParamsPrev={setParamsPrev} paramsPrev={paramsPrev} />
      </AppBlock>
      <AppBlock row style={styles.wrap}>
        {textPrice() && button(textPrice(), onRemovePrice)}
        {textTypeCar() && button(textTypeCar(), onRemoveTypeCar)}
        {paramsPrev.price && button(`Giá: ${paramsPrev.price}`, onRemovePriceCar)}
        {paramsPrev.odo && button(`odo: ${paramsPrev.odo}`, onRemoveOdo)}
        {paramsPrev.location_id &&
          paramsPrev.location_id
            ?.split(',')
            ?.map(item => button(DataUtils.getProvinceName(Number(item)), () => onRemoveLocal(item)))}
        {paramsPrev.category_id &&
          paramsPrev.category_id
            ?.split(',')
            ?.map(item => button(DataUtils.getNameCar(Number(item)), () => onRemoveCar(item)))}
      </AppBlock>
      <TopCarPaging params={paramsPrev} ListHeaderComponent={<AppBlock />} />
    </AppBlock>
  )
}

export default TopCarScreen

const styles = StyleSheet.create({
  wrap: {
    flexWrap: 'wrap',
  },
  iconClose: {
    position: 'absolute',
    top: appSize(-8),
    right: appSize(-8),
  },
  button: {
    borderWidth: appSize(1),
    borderRadius: appSize(12),
    paddingHorizontal: appSize(16),
    paddingVertical: appSize(12),
    borderColor: light.black_06,
    marginTop: appSize(12),
    marginRight: appSize(12),
  },
})
