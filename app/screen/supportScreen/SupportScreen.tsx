import React, {useEffect, useState} from 'react'
import {Linking, ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import QuestionItem from 'app/screen/supportScreen/components/QuestionItem'
import IconCSKH from 'assets/icon/IconCSKH'
import IconGPS from 'assets/icon/IconGPS'
import IconSearch from 'assets/icon/IconSearch'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton, {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import {useDispatch, useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import DataUtils from '@smileTech/utils/DataUtils'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {useCreateChat} from 'app/api/chat/chat'
import {useGetNearestBank} from 'app/api/bank/Bank'
import {typeParamBank} from 'app/api/bank/Bank.typs'
import MapView from 'react-native-maps'
import GPSAnimation from 'app/component/animation/GPSAnimation'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'

import {saveUserLocation} from 'app/redux/userInfoSlice'
import checkAndRequestPermission from '@smileTech/utils/CheckPermission'
import Geolocation from '@react-native-community/geolocation'
import ButtonMapNavigation from 'app/component/map/ButtonMapNavigation'
import {useGetAllQuestion} from 'app/api/support/support'
import ListTopic from 'app/screen/supportScreen/components/ListTopic'

const SupportScreen = () => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {mutate, isLoading} = useCreateChat()
  const [params, setParams] = useState<typeParamBank>({} as typeParamBank)
  const dispatch = useDispatch()

  const {data: listQuestion} = useGetAllQuestion({page_index: 1, page_size: 5})

  const {data, isError, refetch} = useGetNearestBank(params)
  const {userLocation} = useSelector((state: RootState) => state.userInfoSlice)

  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const goToListQuestion = () => navigate('ListQuestionScreen')
  const goToSendSupportRequest = () => navigate('SubmitSupportRequestScreen')
  const goToChatScreen = () => {
    mutate(
      {
        sender: userInfo.id,
        receiver: 2,
      },
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            if (succ?.data?.id) {
              navigate('ChatScreen', {roomId: succ.data.id})
            }
          } else {
            showFlashMessageError(t(LanguageType.errorNetwork))
          }
        },
        onError() {
          showFlashMessageError(t(LanguageType.errorNetwork))
        },
      },
    )
  }
  // const goToChatScreen = () => navigate('ChatScreen')
  const goToMap = () => navigate('TransactionPointScreen')
  const getPermission = () => {
    const text = AppConstant.IS_ANDROID
      ? 'android.permission.ACCESS_FINE_LOCATION'
      : 'ios.permission.LOCATION_WHEN_IN_USE'
    checkAndRequestPermission(text).then(() => {
      Geolocation.getCurrentPosition(
        position => {
          dispatch(
            saveUserLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }),
          )
        },
        error => {
          console.error(error.message)
        },
        {enableHighAccuracy: true, timeout: 30000, maximumAge: 1000},
      )
    })
  }
  const callToSupport = () => {
    Linking.openURL('tel://1900105951').then()
  }
  const getNearestBank = () => {
    if (!userLocation?.latitude || !userLocation?.longitude) {
      return (
        <TouchableOpacity onPress={getPermission}>
          <GPSAnimation />
        </TouchableOpacity>
      )
    } else if (!data?.data?.data && isError) {
      return (
        <TouchableOpacity onPress={() => refetch()}>
          <ErrorAnimation />
        </TouchableOpacity>
      )
    } else if (data?.data?.data[0]) {
      return (
        <TouchableOpacity onPress={goToMap}>
          <MapView
            style={styles.containerMap}
            zoomEnabled
            showsUserLocation
            showsMyLocationButton
            userLocationCalloutEnabled
            initialRegion={{
              latitude: params.lat,
              longitude: params.lng,
              latitudeDelta: 0.02,
              longitudeDelta: 0.0121,
            }}
            showsCompass
          />
          <AppBlock padding={[8, 16]} row center>
            <IconGPS width={24} />
            <AppBlock flex mh={12}>
              <AppText color={light.primary_4}>{data?.data?.data[0].name}</AppText>
              <AppText color={light.black_04} size={10}>
                {data?.data?.data[0].distance?.toString().slice(0, 5)} km
              </AppText>
            </AppBlock>
            <ButtonMapNavigation longitude={data?.data?.data[0]?.lng} latitude={data?.data?.data[0]?.lat} />
          </AppBlock>
        </TouchableOpacity>
      )
    }
  }

  useEffect(() => {
    if (userLocation?.latitude && userLocation.longitude) {
      const tmp = params
      tmp.page_index = 1
      tmp.page_size = 1
      tmp.lat = userLocation.latitude
      tmp.lng = userLocation.longitude
      tmp.distance = 100000
      setParams(tmp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation?.latitude && userLocation.longitude])
  return (
    <AppBlock style={styles.container} pb={bottom}>
      <AppHeader title={t(LanguageType.ConsultingSupport as never) as string} />

      <TouchableOpacity onPress={goToListQuestion}>
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppBlock row background={'#E6EEFF'} padding={[12, 16]} radius={20}>
            <AppBlock flex>
              <AppText size={16} color={light.black_04}>
                {t(LanguageType.Search as never)}
              </AppText>
            </AppBlock>
            <IconSearch stroke={light.primary_3} />
          </AppBlock>
        </AppBlock>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: AppConstant.BOTTOM}}>
        {/* <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT} mt={16} mb={12}>
          <AppText color={light.primary_4} weight={'600'} size={16}>
            {t(LanguageType.NearestHeadquarters as never)}
          </AppText>
        </AppBlock> */}
        <AppText
          ph={AppConstant.APP_ALIGNMENT_DEFAULT}
          mt={16}
          mb={12}
          size={14}
          weight="600"
          color={light.primary4}>
          {t(LanguageType.NearestHeadquarters)}
        </AppText>

        {getNearestBank()}
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppText color={light.primary_4} weight={'600'} size={16} mt={16} mb={12}>
            {t(LanguageType.HelpByTopic as never)}
          </AppText>
          <ListTopic />

          <AppBlock row space={'between'} center>
            <AppText color={light.primary_4} weight={'600'} size={16}>
              {t(LanguageType.FAQ as never)}
            </AppText>

            <TouchableOpacity onPress={goToListQuestion}>
              <AppText color={light.primary_1} weight={'500'}>
                {t(LanguageType.ViewMore as never)}
              </AppText>
            </TouchableOpacity>
          </AppBlock>
          <AppBlock>
            {listQuestion?.data?.data?.map((item, index) => (
              <QuestionItem key={index} item={item} />
            ))}
          </AppBlock>
        </AppBlock>
      </ScrollView>
      <AppText
        color={light.primary_4}
        weight={'600'}
        size={16}
        mt={16}
        mb={12}
        ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
        {t(LanguageType.CustomerCare as never)}
      </AppText>
      <AppBlock row space={'between'} ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
        <AppBlock>
          <AppText color={light.black_01} size={16}>
            {t(LanguageType.CustomerCareCallCenter as never)}
          </AppText>
          <AppText color={light.primary_1} size={20} weight={'600'} onPress={callToSupport}>
            1900 105 951
          </AppText>
        </AppBlock>
        <TouchableOpacity onPress={callToSupport}>
          <IconCSKH />
        </TouchableOpacity>
      </AppBlock>

      <AppProcessingButton
        processing={isLoading}
        width={400}
        text={t(LanguageType.MessageWithCounselor as never) as string}
        mv={12}
        primary
        onPress={goToChatScreen}
      />
      <AppButton
        width={400}
        text={t(LanguageType.SubmitSupportRequest as never) as string}
        style={styles.sendRequestButton}
        textStyle={styles.sendRequestText}
        onPress={goToSendSupportRequest}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  containerMap: {
    width: appSize(428),
    height: appSize(160),
  },
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  sendRequestButton: {
    borderWidth: 1,
    borderColor: light.primary_1,
    marginBottom: AppConstant.BOTTOM,
  },
  sendRequestText: {
    color: light.primary_1,
  },
})

export default SupportScreen
