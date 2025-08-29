import React, {useEffect, useRef, useState} from 'react'
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import LinearGradient from 'react-native-linear-gradient'
import MapView, {Marker} from 'react-native-maps'
import {useTranslation} from 'react-i18next'
import {useDispatch, useSelector} from 'react-redux'

import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import {LanguageType} from '@smileTech/languages/locales/type'
import TransactionPointLoadingScreen from 'app/screen/transactionPointScreen/TransactionPointLoadingScreen'
import IconFilter from 'assets/icon/IconFilter'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import IconGPS from 'assets/icon/IconGPS'
import ModalSelectRange from 'app/component/modal/ModalSelectRange'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import {useGetNearestBank} from 'app/api/bank/Bank'
import {DatumBank, typeParamBank} from 'app/api/bank/Bank.typs'
import LoadingAnimation from 'app/component/animation/LoadingAnimation'
import EmptyData from 'app/component/animation/EmptyData'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {RootState} from 'app/redux/store'
import GPSAnimation from 'app/component/animation/GPSAnimation'
import AppButton from '@smileTech/elements/AppButton'

import {useCheckAndRequestPermission} from '@smileTech/utils/CheckPermission'
import ButtonMapNavigation from 'app/component/map/ButtonMapNavigation'
import {useQueryClient} from '@tanstack/react-query'
import {getPermission} from 'app/component/permissions/Permisstions'

const TransactionPointScreen = () => {
  const checkAndRequestPermission = useCheckAndRequestPermission()
  const {t} = useTranslation()
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  const [showRangeModal, setShowRangeModal] = useState(false)
  const [value, setValue] = useState(100)
  const [params, setParams] = useState<typeParamBank>({} as typeParamBank)
  const {userLocation} = useSelector((state: RootState) => state.userInfoSlice)

  const {data, isLoading} = useGetNearestBank(params)
  const [inputValue, setInputValue] = useState('')

  const [latitude, setLatitude] = useState<number>(21.0683865)
  const [longitude, setLongitude] = useState<number>(105.8035754)
  const mapRef = useRef<MapView | null>(null)

  const handleInputChange = (text: string) => {
    setInputValue(text)
  }
  useEffect(() => {
    if (userLocation?.latitude && userLocation.longitude) {
      const tmp = params
      tmp.page_index = 1
      tmp.page_size = 1
      tmp.lat = userLocation.latitude
      tmp.lng = userLocation.longitude
      tmp.distance = value
      setParams(tmp)
    } else {
      showFlashMessageError('Không thể lấy vị trí của bạn')
      const tmp = params
      tmp.page_index = 1
      tmp.page_size = 20
      tmp.lat = 21.0683865
      tmp.lng = 105.8035754
      tmp.distance = value
      setParams(tmp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation?.latitude && userLocation.longitude, value])

  const toggleRangeModal = () => {
    setShowRangeModal(i => !i)
  }

  const renderItem = ({item}: {item: DatumBank}) => {
    const onPress = () => {
      mapRef.current?.animateToRegion({
        latitude: item.lat,
        longitude: item.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.0121,
      })
      setLatitude(item.lat)
      setLongitude(item.lng)
    }
    return (
      <TouchableOpacity onPress={onPress}>
        <AppBlock padding={[8, 16]} row center style={styles.item}>
          <IconGPS width={24} />
          <AppBlock flex mh={12}>
            <AppText color={light.primary_4}>{item.name}</AppText>
            <AppText color={light.black_04} size={10}>
              {item.distance?.toString().slice(0, 5)} km
            </AppText>
          </AppBlock>
          <ButtonMapNavigation longitude={item.lng} latitude={item.lat} />
        </AppBlock>
      </TouchableOpacity>
    )
  }

  const iconRight = (
    <TouchableOpacity onPress={toggleRangeModal}>
      <AppBlock ph={18} pv={8} row center>
        <AppText color={'#000'} mr={10}>
          {value} km
        </AppText>
        <IconFilter width={22} />
      </AppBlock>
    </TouchableOpacity>
  )
  // const getMap=()=>{
  //   if()
  // }

  useEffect(() => {
    const mSetTimeout = setTimeout(() => {
      if (params?.lat && params?.lng) {
        if (!inputValue || inputValue === '') {
          setParams(prevParams => ({...prevParams, name: ''}))
        } else {
          setParams(prevParams => ({...prevParams, name: inputValue}))
        }
      }
    }, 500)
    return () => {
      clearTimeout(mSetTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue, latitude, longitude])
  if (!userLocation?.latitude || !userLocation.longitude) {
    return (
      <LinearGradient colors={['#C7D8FF', '#FFF', '#FFF', '#E4FDFF']} useAngle={true} angle={239}>
        <AppHeader title={t(LanguageType.TransactionPoint as never) as string} />

        <AppButton block style={styles.container} onPress={() => getPermission(dispatch)}>
          <GPSAnimation containerStyle={{width: appSize(428), height: appSize(315)}} />
          <AppText size={20} bold mb={10}>
            {t(LanguageType.TitleGPS)}
          </AppText>
          <AppText
            ph={AppConstant.APP_ALIGNMENT_DEFAULT}
            size={15}
            center
            mb={10}
            style={{lineHeight: appSize(24)}}>
            {t(LanguageType.AcceptGPS)}
          </AppText>
          <TouchableOpacity activeOpacity={0.7} style={styles.continueButton} onPress={getPermission}>
            <AppText size={15} color="#386BF6" weight="600">
              {t(LanguageType.ContinuePermi)}
            </AppText>
          </TouchableOpacity>
        </AppButton>
      </LinearGradient>
    )
  }
  if (data?.data?.data && isLoading) {
    return <TransactionPointLoadingScreen />
  } else {
    return (
      <AppBlock flex>
        <KeyboardAwareScrollView
          contentContainerStyle={styles.flex1}
          keyboardOpeningTime={Number.MAX_SAFE_INTEGER}
          scrollEnabled={false}
          keyboardShouldPersistTaps="handled">
          <AppBlock background={light.white}>
            <AppHeader title={t(LanguageType.TransactionPoint as never) as string} renderRight={iconRight} />
          </AppBlock>
          <MapView
            ref={mapRef}
            style={styles.containerMap}
            zoomEnabled
            showsUserLocation
            showsMyLocationButton
            userLocationCalloutEnabled
            initialRegion={{
              latitude: userLocation?.latitude || 21.0683865,
              longitude: userLocation?.longitude || 105.8035754,
              latitudeDelta: 0.02,
              longitudeDelta: 0.0121,
            }}
            showsCompass>
            {longitude && latitude ? <Marker coordinate={{latitude, longitude}} title="alo" /> : null}
            {/* <Polyline
            coordinates={[userLocation, selectedMarker.coordinate]}
            strokeColor="#FF5733" // Màu sắc của đường nối
            strokeWidth={3} // Độ dày của đường nối
          /> */}
          </MapView>

          <AppBlock style={styles.footer}>
            <AppBlock center pv={12}>
              <AppBlock width={56} height={4} background={light.black_06} radius={10} />
            </AppBlock>

            <AppInputSearch
              containerStyle={{height: appSize(40)}}
              value={inputValue}
              onChangeText={handleInputChange}
            />
            <AppBlock pv={8} style={styles.listHeader}>
              <AppText right mr={10} color={light.black_04} size={10}>{`${data?.data?.data?.length || 0} ${t(
                LanguageType.searchResult,
              )}`}</AppText>
            </AppBlock>
            {isLoading ? (
              <LoadingAnimation />
            ) : (
              <FlatList
                ListEmptyComponent={
                  <EmptyData
                    containerStyle={{width: appSize(300), height: appSize(300), marginTop: appSize(-50)}}
                  />
                }
                data={data?.data?.data}
                renderItem={renderItem}
                // nestedScrollEnabled={false}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              />
            )}
          </AppBlock>

          {showRangeModal && (
            <ModalSelectRange
              isVisible={showRangeModal}
              onClose={toggleRangeModal}
              value={value}
              setValue={setValue}
            />
          )}
        </KeyboardAwareScrollView>
      </AppBlock>
    )
  }
}

const styles = StyleSheet.create({
  flex1: {
    flexGrow: 1,
  },
  containerMap: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    height: (AppConstant.HEIGHT - 200) / 2,
    backgroundColor: light.white,
    borderTopRightRadius: appSize(24),
    borderTopLeftRadius: appSize(24),
    width: AppConstant.WIDTH,
  },
  listHeader: {
    borderBottomWidth: 2,
    borderColor: light.primary_2,
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: light.black_06,
  },
  container: {
    // flex: 1,
    height: AppConstant.HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: appSize(-70),
  },
  continueButton: {
    paddingVertical: appSize(5),
    paddingHorizontal: appSize(15),
    borderRadius: appSize(8),
    borderWidth: 1,
    marginTop: AppConstant.APP_ALIGNMENT_DEFAULT,
    borderColor: '#386BF6',
  },
})

export default TransactionPointScreen
