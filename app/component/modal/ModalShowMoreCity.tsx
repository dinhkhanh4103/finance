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
import {useGetLocal} from 'app/api/auth/auth'
import {DatumAddress, TypeParamsCar} from 'app/api/auth/auth.type'
import LoadingAnimation from '../animation/LoadingAnimation'

type Props = {
  isVisible: boolean
  onClose: () => void
  setParamsPrev: React.Dispatch<React.SetStateAction<TypeParamsCar>>
}
const ModalShowMoreCity = ({isVisible, onClose, setParamsPrev}: Props) => {
  const {bottom} = useSafeAreaInsets()
  const {data, isLoading} = useGetLocal()

  const [listArea, setListArea] = useState<number[]>([])
  const [dataCity, setDataCity] = useState<DatumAddress[] | undefined>([])
  const [search, setSearch] = useState('')

  const onFilter = () => {
    setParamsPrev(i => ({...i, location_id: listArea.join(',')}))

    onClose()
  }

  const renderItem = ({item}: {item: DatumAddress}) => {
    const isChoice = listArea.includes(item.id)
    const onChoiceCar = () => {
      if (isChoice) {
        const tmp = listArea.filter(sub => sub !== item.id)
        setListArea(tmp)
      } else {
        setListArea(b => [...b, item.id])
      }
    }
    return (
      <TouchableOpacity style={styles.itemCar} onPress={onChoiceCar}>
        <AppText black>{item.name_province}</AppText>
        {isChoice ? <IconSelectCircle /> : <IconCircle />}
      </TouchableOpacity>
    )
  }
  useEffect(() => {
    const mSetTimeout = setTimeout(() => {
      if (!search || search === '') {
        setDataCity(data?.data)
      } else {
        const tmp = data?.data?.filter(item =>
          item.name_province.toLocaleLowerCase().match(search.toLocaleLowerCase()),
        )
        setDataCity(tmp)
      }
    }, 500)
    return () => {
      clearTimeout(mSetTimeout)
    }
  }, [data?.data, search])

  if (isLoading) {
    return <LoadingAnimation />
  } else {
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
              {t(LanguageType.Area)}
            </AppText>
            <IconClose width={24} />
          </TouchableOpacity>
          <AppInputSearch right width={404} onChangeText={setSearch} value={search} stroke={light.primary3} />
          <FlatList
            contentContainerStyle={styles.flatListStyle}
            showsVerticalScrollIndicator={false}
            data={dataCity}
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
}

export default ModalShowMoreCity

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
    paddingVertical: appSize(24),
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
