import {ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import ReactNativeModal from 'react-native-modal'
import light from '@smileTech/theme/light'
import AppText from '@smileTech/elements/AppText'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import IconClose from 'assets/icon/IconClose'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import IconBWM from 'assets/icon/IconBMW'
import IconLexus from 'assets/icon/IconLexus'
import IconMG from 'assets/icon/IconMG'
import IconMercedes from 'assets/icon/IconMercedes'
import IconMitshubishi from 'assets/icon/IconMitshubishi'
import IconPorsche from 'assets/icon/IconPorsche'
import IconToyota from 'assets/icon/IconToyota'
import IconHyundai from 'assets/icon/IconHyundai'
import {dataCity, typeDataCar} from 'app/data'
import {enumPrice, enumNumber, typeRange, enumIdCar, enumTypeTopCar} from 'app/type'
import AppButton from '@smileTech/elements/AppButton'
import RangeSlider from '@smileTech/elements/RangeSlider'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import {TypeParamsCar} from 'app/api/auth/auth.type'
import {GestureHandlerRootView} from 'react-native-gesture-handler'

type Props = {
  isVisible: boolean
  onClose: () => void
  onOpenFirm: () => void
  onOpenCity: () => void
  setParamsPrev: React.Dispatch<React.SetStateAction<TypeParamsCar>>
  paramsPrev?: TypeParamsCar
}
export const dataCar: typeDataCar[] = [
  {
    id: enumIdCar.BMW,
    name: 'BMW',
    icon: <IconBWM />,
  },
  {
    id: enumIdCar.LEXUS,
    name: 'Lexus',
    icon: <IconLexus />,
  },
  {
    id: enumIdCar.PORSCHE,
    name: 'Porsche',
    icon: <IconPorsche />,
  },
  {
    id: enumIdCar.Mitshubishi,
    name: 'Mitsubishi',
    icon: <IconMitshubishi />,
  },
  {
    id: enumIdCar.MG,
    name: 'MG',
    icon: <IconMG />,
  },
  {
    id: enumIdCar.TOYOTA,
    name: 'Toyota',
    icon: <IconToyota />,
  },
  {
    id: enumIdCar.MERCEDES,
    name: 'Mercedes',
    icon: <IconMercedes />,
  },
  {
    id: enumIdCar.AUDI,
    name: 'Hyundai',
    icon: <IconHyundai />,
  },
]
const ModalFilterCar = ({setParamsPrev, isVisible, onClose, onOpenFirm, onOpenCity, paramsPrev}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const [listCity, setListCity] = useState<string[]>(paramsPrev?.location_id?.split(',') || [])
  const [selectPrice, setSelectPrice] = useState<string | undefined>(undefined)
  const [selectNumberCar, setSelectUmberCar] = useState<number | undefined>(undefined)
  const [listCar, setListCar] = useState<string[]>(paramsPrev?.category_id?.split(',') || [])
  const DEFAULT_MIN_PRICE = paramsPrev?.type === enumTypeTopCar.RENT ? 100000 : 100000000
  const DEFAULT_MAX_PRICE = paramsPrev?.type === enumTypeTopCar.RENT ? 10000000 : 10000000000
  const [minPrice, setMinPrice] = useState(DEFAULT_MIN_PRICE)
  const [maxPrice, setMaxPrice] = useState(DEFAULT_MAX_PRICE)

  const DEFAULT_MIN_ODO = 0
  const DEFAULT_MAX_ODO = 200000
  const [minValueOdo, setMinValueOdo] = useState(DEFAULT_MIN_ODO)
  const [maxValueOdo, setMaxValueOdo] = useState(DEFAULT_MAX_ODO)
  const onToggleSelectPrice = (a: enumPrice) => {
    setSelectPrice(i => (i === a ? undefined : a))
  }
  const onToggleSelectNumberCar = (a: enumNumber) => {
    setSelectUmberCar(i => (i === a ? undefined : a))
  }

  const onFilter = () => {
    // paramsCar.current.price_product = selectPrice
    // paramsCar.current.type_car = selectNumberCar
    // paramsCar.current.category_id = listCar.join(',')
    // paramsCar.current.location_id = listCity.join(',')
    setParamsPrev(i => ({
      ...i,
      price_product: selectPrice,
      type_car: selectNumberCar,
      category_id: listCar.join(','),
      location_id: listCity.join(','),
      ...((minPrice !== DEFAULT_MIN_PRICE || maxPrice !== DEFAULT_MAX_PRICE) && {
        price: `${minPrice}-${maxPrice}`,
      }),
      ...((minValueOdo !== DEFAULT_MIN_ODO || maxValueOdo !== DEFAULT_MAX_ODO) && {
        odo: `${minValueOdo}-${maxValueOdo}`,
      }),
    }))
    onClose()
  }
  const onValueChange = (range: typeRange) => {
    setMinPrice(range.min)
    setMaxPrice(range.max)
  }
  const onValueChangeOdo = (range: typeRange) => {
    setMinValueOdo(range.min)
    setMaxValueOdo(range.max)
  }
  useEffect(() => {
    setListCity(paramsPrev?.location_id?.split(',') || [])
  }, [paramsPrev?.location_id])
  useEffect(() => {
    setListCar(paramsPrev?.category_id?.split(',') || [])
  }, [paramsPrev?.category_id])

  useEffect(() => {
    setMinPrice(DEFAULT_MIN_PRICE)
    setMaxPrice(DEFAULT_MAX_PRICE)
  }, [DEFAULT_MAX_PRICE, DEFAULT_MIN_PRICE])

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
        <GestureHandlerRootView style={styles.flex1}>
          <TouchableOpacity onPress={onClose} style={styles.buttonHeader}>
            <AppBlock width={24} />
            <AppText weight="600" size={18}>
              {t(LanguageType.Filter)}
            </AppText>
            <IconClose width={24} />
          </TouchableOpacity>
          <ScrollView style={styles.contentModal} showsVerticalScrollIndicator={false}>
            <AppText weight="600" size={16} mb={10}>
              {t(LanguageType.Arrange)}
            </AppText>
            <AppBlock row center space="between">
              <TouchableOpacity
                style={selectPrice === enumPrice.LOW_TO_HIGH ? styles.buttonFocus : styles.buttonNoFocus}
                onPress={() => onToggleSelectPrice(enumPrice.LOW_TO_HIGH)}>
                <AppText color={selectPrice === enumPrice.LOW_TO_HIGH ? light.white : light.primary4}>
                  {t(LanguageType.LowToHigh)}
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={selectPrice === enumPrice.HIGH_TO_LOW ? styles.buttonFocus : styles.buttonNoFocus}
                onPress={() => onToggleSelectPrice(enumPrice.HIGH_TO_LOW)}>
                <AppText color={selectPrice === enumPrice.HIGH_TO_LOW ? light.white : light.primary4}>
                  {t(LanguageType.HighToLow)}
                </AppText>
              </TouchableOpacity>
            </AppBlock>
            <AppText weight="600" size={16} mb={10} mt={16}>
              {t(LanguageType.Type)}
            </AppText>
            <AppBlock row center space="between">
              <TouchableOpacity
                style={selectNumberCar === enumNumber.FLOOR ? styles.buttonFocus : styles.buttonNoFocus}
                onPress={() => onToggleSelectNumberCar(enumNumber.FLOOR)}>
                <AppText color={selectNumberCar === enumNumber.FLOOR ? light.white : light.primary4}>
                  {t(LanguageType.FloorNumber)}
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={selectNumberCar === enumNumber.AUTO ? styles.buttonFocus : styles.buttonNoFocus}
                onPress={() => onToggleSelectNumberCar(enumNumber.AUTO)}>
                <AppText color={selectNumberCar === enumNumber.AUTO ? light.white : light.primary4}>
                  {t(LanguageType.AutomaticNumber)}
                </AppText>
              </TouchableOpacity>
            </AppBlock>

            <AppText size={16} weight="600" mv={16}>
              {t(LanguageType.price)}
            </AppText>
            <AppBlock row center space="between" mb={16}>
              <AppText color={light.primary3}>{CurrencyFormatter(minPrice, ' VND')}</AppText>
              <AppText color={light.primary3}>{CurrencyFormatter(maxPrice, ' VND')}</AppText>
            </AppBlock>
            <RangeSlider
              sliderWidth={AppConstant.IS_ANDROID ? 300 : 330}
              min={DEFAULT_MIN_PRICE}
              max={DEFAULT_MAX_PRICE}
              step={100000}
              onValueChange={(range: typeRange) => onValueChange(range)}
              initValue={{min: minPrice, max: maxPrice}}
            />

            <AppText size={16} weight="600" mt={20} mb={16}>
              ODO
            </AppText>
            <AppBlock row center space="between" mb={16}>
              <AppText color={light.primary3}>{CurrencyFormatter(minValueOdo, ' Km')}</AppText>
              <AppText color={light.primary3}>{CurrencyFormatter(maxValueOdo, ' Km')}</AppText>
            </AppBlock>
            <RangeSlider
              sliderWidth={AppConstant.IS_ANDROID ? 300 : 330}
              min={0}
              max={200000}
              step={10}
              onValueChange={(range: typeRange) => onValueChangeOdo(range)}
              initValue={{min: minValueOdo, max: maxValueOdo}}
            />

            <AppBlock row center space="between" mt={16}>
              <AppText size={16} weight="600">
                {t(LanguageType.Firm)}
              </AppText>
              <TouchableOpacity onPress={onOpenFirm}>
                <AppText primary weight="500">
                  {t(LanguageType.ShowMore)}
                </AppText>
              </TouchableOpacity>
            </AppBlock>
            <AppBlock row style={styles.fw}>
              {dataCar.map((item, index) => {
                const isChoice = listCar.includes(item.id.toString())
                // paramsPrev?.category_id?.split(',').includes(item.id.toString())
                const onChoiceCar = () => {
                  if (isChoice) {
                    const tmp = listCar.filter(sub => sub !== item.id.toString())
                    setListCar(tmp)
                  } else {
                    setListCar(b => [...b, item.id.toString()])
                  }
                }
                return (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.7}
                    style={isChoice ? styles.buttonChoiceCar : styles.buttonCar}
                    onPress={onChoiceCar}>
                    {item.icon}
                    <AppText mt={8}>{item.name}</AppText>
                  </TouchableOpacity>
                )
              })}
            </AppBlock>
            <AppBlock row center space="between" mt={16}>
              <AppText size={16} weight="600">
                {t(LanguageType.Area)}
              </AppText>
              <TouchableOpacity onPress={onOpenCity}>
                <AppText primary weight="500">
                  {t(LanguageType.ShowMore)}
                </AppText>
              </TouchableOpacity>
            </AppBlock>
            <AppBlock row style={styles.fw}>
              {dataCity.map((item, index) => {
                const isChoice = listCity.includes(item.id)
                const onChoiceCity = () => {
                  console.log('onChoiceCity: ', item.id, listCity)

                  if (isChoice) {
                    const tmp = listCity.filter(sub => sub !== item.id)
                    setListCity(tmp)
                    console.log('isChoice: ', tmp, item.id)
                  } else {
                    setListCity(b => [...b, item.id])
                  }
                }
                return (
                  <TouchableOpacity
                    onPress={onChoiceCity}
                    key={index}
                    style={isChoice ? styles.focusCity : styles.noFocusCity}>
                    <AppText color={isChoice ? light.white : light.primary4}>{item.text}</AppText>
                  </TouchableOpacity>
                )
              })}
            </AppBlock>
            <AppBlock height={50} />
          </ScrollView>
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
        </GestureHandlerRootView>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalFilterCar

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  noFocusCity: {
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.black6,
    marginRight: appSize(12),
    marginTop: appSize(12),
  },
  focusCity: {
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    borderRadius: appSize(12),
    marginRight: appSize(12),
    backgroundColor: light.primary,
    marginTop: appSize(12),
  },
  fw: {
    flexWrap: 'wrap',
  },
  buttonCar: {
    width: appSize(101),
    height: appSize(90),
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: appSize(12),
    backgroundColor: light.white,
  },
  buttonChoiceCar: {
    width: appSize(101),
    height: appSize(90),
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: appSize(12),
    backgroundColor: light.bgHeaderMain,
  },
  buttonNoFocus: {
    height: appSize(42),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL / 2 - 10),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: appSize(12),
    borderWidth: appSize(1),
    borderColor: light.black6,
  },
  buttonFocus: {
    height: appSize(42),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL / 2 - 10),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: appSize(12),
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
})
