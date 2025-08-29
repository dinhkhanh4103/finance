import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import React, {useEffect, useState} from 'react'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import ReactNativeModal from 'react-native-modal'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import IconClose from 'assets/icon/IconClose'
import {t} from 'i18next'
import IconBack from 'assets/icon/IconBack'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import IconCircle from 'assets/icon/IconCircle'
import IconSelectCircle from 'assets/icon/IconSelectCircle'
import AppButton from '@smileTech/elements/AppButton'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useGetAllFirm} from 'app/api/product/product'
import {dataFirmCar} from 'app/api/product/product.type'
import {TypeParamsCar} from 'app/api/auth/auth.type'
import AppImage from '@smileTech/elements/AppImage'
import {enumIdCar} from 'app/type'
import IconBWM from 'assets/icon/IconBMW'
import IconLexus from 'assets/icon/IconLexus'
import IconPorsche from 'assets/icon/IconPorsche'
import IconMG from 'assets/icon/IconMG'
import IconToyota from 'assets/icon/IconToyota'
import IconMercedes from 'assets/icon/IconMercedes'
import IconMitshubishi from 'assets/icon/IconMitshubishi'
import Images from 'assets/image/Images'
import DataUtils from '@smileTech/utils/DataUtils'

type Props = {
  isVisible: boolean
  onClose: () => void
  setParamsPrev: React.Dispatch<React.SetStateAction<TypeParamsCar>>
}
const ModalShowMoreFirm = ({isVisible, onClose, setParamsPrev}: Props) => {
  const {bottom} = useSafeAreaInsets()
  const [listCar, setListCar] = useState<number[]>([])
  const {data} = useGetAllFirm({type: 1})
  console.log('data xe: ', data)

  const [dataCar, setDataCar] = useState<dataFirmCar[]>()
  const [search, setSearch] = useState('')

  const onFilter = () => {
    setParamsPrev(i => ({...i, category_id: listCar.join(',')}))
    onClose()
  }

  const renderItem = ({item, index}: {item: dataFirmCar; index: number}) => {
    const getIconCar = () => {
      switch (item.id) {
        case enumIdCar.AUDI:
          return <AppImage source={Images.audi} width={48} height={48} />
        case enumIdCar.BMW:
          return <IconBWM />
        case enumIdCar.LEXUS:
          return <IconLexus />
        case enumIdCar.PORSCHE:
          return <IconPorsche />
        case enumIdCar.MG:
          return <IconMG />
        case enumIdCar.TOYOTA:
          return <IconToyota />
        case enumIdCar.MERCEDES:
          return <IconMercedes />
        case enumIdCar.Mitshubishi:
          return <IconMitshubishi />
        case enumIdCar.FERRARI:
          return <AppImage source={Images.ferrari} width={48} height={48} />
        case enumIdCar.NISSAN:
          return <AppImage source={Images.nissan} width={48} height={48} />
        case enumIdCar.KIA:
          return <AppImage source={Images.kia} width={48} height={48} />
        case enumIdCar.MCLAREN:
          return <AppImage source={Images.mcLaren} width={48} height={48} />

        default:
          return <AppImage source={DataUtils.getImageUrl(item.image_url)} width={48} height={48} />
      }
    }
    const isChoice = listCar.includes(index)
    const onChoiceCar = () => {
      if (isChoice) {
        const tmp = listCar.filter(sub => sub !== index)
        setListCar(tmp)
      } else {
        setListCar(b => [...b, index])
      }
    }
    return (
      <TouchableOpacity style={styles.itemCar} onPress={onChoiceCar}>
        <AppBlock row center>
          {/* <AppImage source={DataUtils.getImageUrl(item.image_url)} width={48} height={48} /> */}
          {getIconCar()}
          <AppText ml={16}>{item.name_brand_car}</AppText>
        </AppBlock>
        {isChoice ? <IconSelectCircle /> : <IconCircle />}
      </TouchableOpacity>
    )
  }

  useEffect(() => {
    const mTimeout = setTimeout(() => {
      if (!search || search === '') {
        setDataCar(data?.data)
      } else {
        const tmp = data?.data?.filter(item =>
          item.name_brand_car.toLocaleLowerCase().match(search.toLocaleLowerCase()),
        )
        setDataCar(tmp)
      }
    }, 500)
    return () => {
      clearTimeout(mTimeout)
    }
  }, [data?.data, search])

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
          <IconBack />
          <AppText weight="600" size={18}>
            {t(LanguageType.Filter)}
          </AppText>
          <IconClose width={24} />
        </TouchableOpacity>
        <AppInputSearch right width={404} stroke={light.primary3} onChangeText={setSearch} value={search} />
        <FlatList
          contentContainerStyle={styles.flatListStyle}
          showsVerticalScrollIndicator={false}
          data={dataCar}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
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

export default ModalShowMoreFirm

const styles = StyleSheet.create({
  flatListStyle: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    marginTop: appSize(16),
    flexGrow: 1,
    paddingBottom: appSize(100),
  },
  itemCar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: appSize(1),
    borderBottomColor: light.black6,
    paddingVertical: appSize(8),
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
  buttonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: appSize(16),
    paddingHorizontal: appSize(12),
    borderBottomWidth: 0.3,
    borderBottomColor: light.borderInput,
    marginBottom: appSize(16),
  },
})
