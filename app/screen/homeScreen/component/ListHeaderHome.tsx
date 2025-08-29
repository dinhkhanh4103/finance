import React, {useEffect, useState} from 'react'
import {ImageBackground, Pressable, StyleSheet, TouchableOpacity} from 'react-native'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import IconCommunity from 'assets/icon/IconCommunity'
import IconGPS from 'assets/icon/IconGPS'
import IconPay from 'assets/icon/IconPay'
import IconVayVon from 'assets/icon/IconVayVon'
import Images from 'assets/image/Images'
import {useTranslation} from 'react-i18next'
import {MotiView} from 'moti'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import ModalLoanForm from 'app/component/modal/ModalLoanForm'
import ModalPaymentMethod from 'app/component/modal/ModalPaymentMethod'
import BannerComponent from 'app/screen/buyOrSaleCar/component/BannerComponent'
import {useGetNearestBank} from 'app/api/bank/Bank'
import {typeParamBank} from 'app/api/bank/Bank.typs'
import {useDispatch, useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import ButtonMapNavigation from 'app/component/map/ButtonMapNavigation'
import IconInvest from 'assets/icon/IconInvest'
import LoanRequestListItemHome from 'app/screen/loan/components/LoanRequestListItemHome'
import LoanInvestListItemHome from 'app/screen/loan/components/LoanInvestListItemHome'
import {useCheckAndRequestPermission} from '@smileTech/utils/CheckPermission'
import {useQueryClient} from '@tanstack/react-query'
import {getPermission} from 'app/component/permissions/Permisstions'

const ListHeaderHome = () => {
  //   const {top} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {userLocation} = useSelector((state: RootState) => state.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const [showLoanModal, setShowLoanModal] = useState(false)

  const toggleLoanModal = () => setShowLoanModal(prevState => !prevState)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const togglePaymentModal = () => setShowPaymentModal(prevState => !prevState)
  const goToIntroduce = () => navigate('AboutAppScreen')
  const goToInvestment = () => navigate('InvestmentScreen')
  const [params, setParams] = useState<typeParamBank>({} as typeParamBank)
  const {data} = useGetNearestBank(params)

  // const [infoBank, setInfoBank] = useState()
  const dataButton = [
    {
      id: 1,
      text: t(LanguageType.borrowCapital),
      icon: <IconVayVon />,
      onPress: toggleLoanModal,
    },
    {
      id: 5,
      text: t(LanguageType.Investment),
      icon: <IconInvest />,
      onPress: goToInvestment,
    },
    // {
    //   id: 2,
    //   text: t(LanguageType.buySellCar),
    //   icon: <IconBuyCar />,
    //   onPress: () => navigate('BuyOrSaleCarScreen'),
    // },
    {
      id: 3,
      text: t(LanguageType.pay),
      icon: <IconPay />,
      onPress: togglePaymentModal,
    },
    {
      id: 4,
      text: t(LanguageType.Introduce),
      icon: <IconCommunity />,
      onPress: goToIntroduce,
    },
  ]
  const onSeeMoreCar = () => {
    navigate('TopCarScreen')
  }
  const goToMap = () => {
    navigate('TransactionPointScreen')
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

  //
  const checkAndRequestPermission = useCheckAndRequestPermission()
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  return (
    <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <MotiView
        from={{opacity: 0, translateY: 30}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 100}}>
        <BannerComponent />
      </MotiView>

      <MotiView
        from={{opacity: 0, translateY: 30}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 150}}>
        <AppBlock row center space="between" mb={16} width={AppConstant.WIDTH_MARGIN_HORIZONTAL}>
          {dataButton.map(item => (
            <TouchableOpacity onPress={item.onPress} key={item.id} style={styles.buttonSmall}>
              {item.icon}
              <AppText mt={8} size={10} color={light.primary4}>
                {item.text}
              </AppText>
            </TouchableOpacity>
          ))}
        </AppBlock>
      </MotiView>

      <MotiView
        from={{opacity: 0, translateY: 30}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 200}}>
        <AppBlock width={AppConstant.WIDTH_MARGIN_HORIZONTAL} shadow padding={12} middle>
          <AppImage
            source={Images.imageMobile}
            width={428}
            height={120}
            resizeMode="cover"
            style={styles.imageCard}
          />
          <AppText weight="500" color={light.primary4} size={16} mb={8}>
            {t(LanguageType.joinBankCS)}
          </AppText>
          <AppBlock width={106}>
            <AppButton
              onPress={goToIntroduce}
              width={106}
              height={36}
              primary
              radius={8}
              text={t(LanguageType.Share)}
            />
          </AppBlock>
        </AppBlock>
      </MotiView>

      <MotiView
        from={{opacity: 0, translateY: 30}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 250}}>
        <AppText mt={16} mb={12} size={14} weight="600" color={light.primary4}>
          {t(LanguageType.checkPoint)}
        </AppText>
        {data?.data?.data ? (
          <TouchableOpacity style={styles.button} onPress={goToMap}>
            <ImageBackground source={Images.imageMap} style={styles.imageMap} resizeMode="cover">
              <AppBlock row center>
                <IconGPS />
                <AppBlock ml={12}>
                  <AppText numberOfLines={2} style={{maxWidth: appSize(260)}} color={light.primary4}>
                    {data?.data?.data[0]?.name}
                  </AppText>
                  <AppText mt={8} size={10} color={light.borderInput}>
                    {data?.data?.data[0]?.distance?.toString().slice(0, 5)} km
                  </AppText>
                </AppBlock>
              </AppBlock>
              <ButtonMapNavigation longitude={data?.data?.data[0]?.lng} latitude={data?.data?.data[0]?.lat} />
            </ImageBackground>
          </TouchableOpacity>
        ) : (
          // <LoadingAnimation containerStyle={{width: appSize(80), height: appSize(80)}} />
          <Pressable
            onPress={() => getPermission(dispatch)}
            style={[
              {
                borderWidth: 0.8,
                justifyContent: 'center',
                borderColor: '#7C9AEA',
                borderRadius: appSize(10),
                backgroundColor: '#f4f5fa',
              },
              styles.button,
            ]}>
            <AppText size={appSize(13)} style={{textAlign: 'center', lineHeight: appSize(20)}}>
              {t(LanguageType.LocationOff)}
            </AppText>
            <AppText
              weight="600"
              color="#386BF6"
              size={appSize(13)}
              style={{textAlign: 'center', lineHeight: appSize(20)}}>
              {t(LanguageType.Continue)}
            </AppText>
          </Pressable>
        )}
      </MotiView>
      {/* Danh sách danh mục vay  */}
      <AppBlock>
        <LoanRequestListItemHome title={t(LanguageType.requestSupport)} />
        <LoanInvestListItemHome />
      </AppBlock>
      {/*  */}
      <ModalLoanForm isVisible={showLoanModal} onClose={toggleLoanModal} />
      <ModalPaymentMethod isVisible={showPaymentModal} onClose={togglePaymentModal} />
    </AppBlock>
  )
}

export default ListHeaderHome

const styles = StyleSheet.create({
  button: {
    height: appSize(76),
    marginBottom: appSize(16),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
  },
  imageMap: {
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    height: appSize(76),
    paddingHorizontal: appSize(16),
    paddingVertical: appSize(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageCard: {
    position: 'absolute',
    zIndex: -1,
    alignSelf: 'center',
  },
  buttonSmall: {
    width: appSize(80),
    alignItems: 'center',
    justifyContent: 'center',
  },
})
