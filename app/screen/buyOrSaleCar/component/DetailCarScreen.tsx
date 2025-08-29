import {
  LayoutAnimation,
  LayoutChangeEvent,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import React, {useEffect, useRef, useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import IconBack from 'assets/icon/IconBack'
import light from '@smileTech/theme/light'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import AppButton, {AppProcessingButton} from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import AppText from '@smileTech/elements/AppText'
import BannerDetailProduct from './BannerDetailProduct'
import IconCare from 'assets/icon/IconCare'
import IconOclock from 'assets/icon/IconOclock'
import moment from 'moment'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import IconPhone from 'assets/icon/IconPhone'
import IconChat from 'assets/icon/IconChat'
import Images from 'assets/image/Images'
import IconOdo from 'assets/icon/IconOdo'
import IconType from 'assets/icon/IconType'
import IconGPS from 'assets/icon/IconGPS'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import ImageViewing from 'app/component/imageViewing'
import {useCreateOrder, useGetDetailProduct, useLikeProduct} from 'app/api/product/product'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import {useCreateChat} from 'app/api/chat/chat'
import HandleLoading from 'app/component/modal/HandleLoading'
import {RootState} from 'app/redux/store'
import {useSelector} from 'react-redux'
import {enumIs_authenticated, enumIsOrder, enumLike, enumTypeOrder, enumTypeTopCar} from 'app/type'
import SuggestCarComponent from './SuggestCarComponent'
import ModalSelectTypeBuy from 'app/component/modal/ModalSelectTypeBuy'
import ModalLoanForm from 'app/component/modal/ModalLoanForm'
import {useQueryClient} from '@tanstack/react-query'
import {ParamsCreateOrder} from 'app/api/product/product.type'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'

const DetailCarScreen = ({navigation, route}: StackScreenProps<ParamsRootNav, 'DetailCarScreen'>) => {
  const {top, bottom} = useSafeAreaInsets()
  const {t} = useTranslation()
  const {mutate, isLoading} = useCreateChat()
  const {mutate: mutateLike} = useLikeProduct()
  const {mutate: mutateOrder, isLoading: isLoadingOrder} = useCreateOrder()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  const {id} = route.params
  const {data, isError, refetch} = useGetDetailProduct(id)
  const [visibleImage, setIsVisibleImage] = useState(false)
  const [isButtonVisible, setIsButtonVisible] = useState(true)
  const [orderData, setOrderData] = useState<ParamsCreateOrder>()
  const [isProcessing, setIsProcessing] = useState(false)

  const [showLoanModal, setShowLoanModal] = useState(false)

  const toggleLoanModal = (dataOrder?: ParamsCreateOrder) => {
    setOrderData(dataOrder)
    setShowLoanModal(prevState => !prevState)
  }

  const [isCare, setIsCare] = useState(data?.data?.is_like === enumLike.like)
  const [isSeeMore, setIsSeeMore] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isOrder, setIsOrder] = useState(data?.data?.is_order === enumIsOrder.ordered)
  const textRef = useRef<Text>(null)
  const queryOption = useQueryClient()
  const disable = isOrder || data?.data?.is_available === 0 || userInfo.is_authenticated !== 3

  const textButton =
    userInfo.is_authenticated === enumIs_authenticated.VERIFIED
      ? data?.data?.is_available === 1
        ? data?.data?.type === enumTypeTopCar.SELL
          ? isOrder
            ? t(LanguageType.Odereddddddd)
            : t(LanguageType.Ordered)
          : isOrder
          ? t(LanguageType.Rented)
          : t(LanguageType.CarRental)
        : t(LanguageType.NotCar)
      : t(LanguageType.waringVerify)

  const onBack = () => navigation.goBack()
  const onCare = () => {
    setIsCare(i => !i)
    mutateLike(
      {product_id: id},
      {
        onSuccess(succ) {
          if (DataUtils.successfully(succ)) {
            showFlashMessageSuccess(succ)
            queryOption.invalidateQueries({queryKey: ['useGetAllListLike-']})
          } else {
            showFlashMessageError(succ)
          }
        },
        onError(err) {
          setIsCare(i => !i)
          showFlashMessageError(err)
        },
      },
    )
  }
  const listImageBanner = data?.data?.image_url?.map(img => DataUtils.getImageUrl(img))
  const handleTextLayout = (event: LayoutChangeEvent) => {
    const {height} = event.nativeEvent.layout
    if (height < 50) {
      setIsButtonVisible(false)
    } else {
      setIsButtonVisible(true)
    }
  }
  const onPay = (type = enumTypeOrder.BOUGHT) => {
    if (type === enumTypeOrder.INSTALLMENT) {
      toggleLoanModal({
        product_id: id,
        bought_from: data?.data?.user?.id || 0,
        type: enumTypeOrder.INSTALLMENT,
      })
      return
    }
    if (data?.data?.type && id) {
      mutateOrder(
        {
          product_id: id,
          bought_from: data?.data?.user?.id,
          type: type,
        },
        {
          onSuccess(succ) {
            if (DataUtils.successfully(succ)) {
              showFlashMessageSuccess(succ)
            } else {
              setIsOrder(i => !i)
              showFlashMessageError(succ)
            }
          },
          onError(err) {
            setIsOrder(i => !i)
            showFlashMessageError(err)
          },
        },
      )
    }
  }
  const onHandleCreate = () => {
    setIsOrder(i => !i)
    if (data?.data?.type === enumTypeTopCar.SELL) {
      setIsVisible(true)
      setIsProcessing(true)
    } else {
      onPay(enumTypeOrder.BOUGHT)
    }
  }
  const onSeeMore = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    setIsSeeMore(i => !i)
  }
  const dataButton = [
    {
      icon: <IconOclock width={24} />,
      title: t(LanguageType.yearOfProduction),
      detail: data?.data?.product_detail?.year_manufacture,
    },
    {
      icon: <IconOdo />,
      title: 'ODO',
      detail: `${data?.data?.product_detail?.odo} Km`,
    },
    {
      icon: <IconType />,
      title: t(LanguageType.Type),
      detail:
        data?.data?.product_detail?.type_car === 1
          ? t(LanguageType.AutomaticNumber)
          : t(LanguageType.FloorNumber),
    },
    {
      icon: <IconGPS stroke={light.black_04} />,
      title: t(LanguageType.area),
      detail: data?.data?.product_detail?.location?.name_province,
    },
  ]
  const [indexImageViewing, setIndexImageViewing] = useState(0)
  const onOpenImageViewing = (index: number) => {
    setIndexImageViewing(index)
    setIsVisibleImage(true)
  }

  const onCall = () => {
    Linking.openURL(`tel://${data?.data?.user?.phone}`).then()
  }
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
              navigation.navigate('ChatScreen', {roomId: succ.data.id})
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
  const goToProfile = () => {
    if (data?.data?.user?.id) {
      navigation.navigate('ProfileMemberScreen', {id: data?.data?.user?.id})
    }
  }
  // const onOpenSelectTypeBuy=()=>{

  // }
  const onToggleModal = () => {
    setIsVisible(false)
    setIsProcessing(false)
  }

  useEffect(() => {
    if (visibleImage) {
      if (!AppConstant.IS_IOS) {
        StatusBar.setTranslucent(false)
      }
      StatusBar.setHidden(true)
    } else {
      if (!AppConstant.IS_IOS) {
        StatusBar.setTranslucent(true)
        StatusBar.setBackgroundColor('transparent')
      }
      StatusBar.setHidden(false)
      StatusBar.setBarStyle('dark-content')
    }
  }, [visibleImage])
  useEffect(() => {
    if (data?.data?.is_like) {
      setIsCare(data?.data?.is_like === enumLike.like)
    }
  }, [data?.data?.is_like])
  useEffect(() => {
    if (data?.data?.is_order) {
      setIsOrder(data?.data?.is_order === enumIsOrder.ordered)
    }
  }, [data?.data?.is_order])
  console.log('loi: ', data?.data, isError)

  if (isError) {
    return (
      <TouchableOpacity style={{flex: 1}} onPress={() => refetch()}>
        <TouchableOpacity onPress={onBack} style={[styles.buttonBack, {marginTop: top}]}>
          <IconBack strokeWidth={3} />
        </TouchableOpacity>
        <ErrorAnimation />
      </TouchableOpacity>
    )
  }
  return (
    <AppBlock flex background={light.white}>
      <TouchableOpacity onPress={onBack} style={[styles.buttonBack, {marginTop: top}]}>
        <IconBack color={light.white} strokeWidth={3} />
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.root} showsVerticalScrollIndicator={false}>
        {data?.data?.image_url ? (
          <BannerDetailProduct data={data?.data?.image_url} onPress={onOpenImageViewing} />
        ) : null}
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppBlock row center space="between">
            <AppText size={18} weight="600">
              {data?.data?.name}
            </AppText>
            <TouchableOpacity onPress={onCare}>
              {isCare ? <IconCare fill={light.danger} /> : <IconCare />}
            </TouchableOpacity>
          </AppBlock>
          <AppBlock mt={8} row center>
            <IconOclock />
            <AppText ml={8} size={11} color={light.black_04}>
              {moment(data?.data?.created_date).format('DD/MM/YYYY')}
            </AppText>
          </AppBlock>

          {data?.data?.type === enumTypeTopCar.SELL ? (
            <AppBlock>
              <AppText weight="600" size={18} mt={12} mb={28} color={light.primary3}>
                {CurrencyFormatter(data?.data?.price_product, ' VND')}
              </AppText>
              <AppBlock row center space="between">
                <AppBlock>
                  <AppBlock row center mb={8}>
                    {/* <IconMercedes /> */}
                    <AppImage
                      source={DataUtils.getImageUrl(data?.data?.user?.avatar)}
                      width={48}
                      height={48}
                      radius={48}
                    />
                    <AppBlock ml={12}>
                      <AppText semiBold size={14}>
                        {data?.data?.user?.full_name}
                      </AppText>
                      <AppText mt={8} maxWidth={199} size={10} numberOfLines={2}>
                        {data?.data?.user?.address?.address_detail_2?.detail}
                      </AppText>
                    </AppBlock>
                  </AppBlock>
                  {/* <TouchableOpacity onPress={goToProfile}>
                    <AppText primary>{t(LanguageType.ViewProfile)}</AppText>
                  </TouchableOpacity> */}
                </AppBlock>
                <AppBlock>
                  <TouchableOpacity style={styles.buttonCall} onPress={onCall}>
                    <IconPhone width={16} fill={light.call} />
                    <AppText size={10} color={light.call} ml={6}>
                      {t(LanguageType.Contact)}
                    </AppText>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.buttonTexting} onPress={goToChatScreen}>
                    <IconChat />
                    <AppText size={10} color={light.primary} ml={6}>
                      {t(LanguageType.Texting)}
                    </AppText>
                  </TouchableOpacity>
                </AppBlock>
              </AppBlock>
            </AppBlock>
          ) : (
            <AppBlock row center space="between" mt={12}>
              <AppBlock row>
                <AppText weight="600" size={20} color={light.primary3}>
                  {DataUtils.formatMoney(data?.data?.price_product)}
                </AppText>
                <AppText mt={10} black>
                  /ngày
                </AppText>
              </AppBlock>
              <AppBlock row center>
                <TouchableOpacity style={styles.buttonCall} onPress={onCall}>
                  <IconPhone width={16} fill={light.call} />
                  <AppText size={10} color={light.call} ml={6}>
                    {t(LanguageType.Contact)}
                  </AppText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonTexting2} onPress={goToChatScreen}>
                  <IconChat />
                  <AppText size={10} color={light.primary} ml={6}>
                    {t(LanguageType.Texting)}
                  </AppText>
                </TouchableOpacity>
              </AppBlock>
            </AppBlock>
          )}

          <AppBlock
            width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
            height={124}
            shadow
            padding={12}
            middle
            mv={10}
            radius={10}
            background={light.white}>
            <AppImage
              source={Images.bank}
              width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
              height={124}
              resizeMode="cover"
              style={styles.imageCard}
            />
            <AppText size={16} semiBold color={light.primary_4}>
              {t(LanguageType.borrowCapital)}
            </AppText>
            <AppText maxWidth={190} color={light.black_04} size={10} regular mb={8}>
              Khoản vay từ 1.000.000 VNĐ Thời hạn vay lên đến 36 tháng
            </AppText>
            <AppBlock width={106}>
              <AppButton
                onPress={() => toggleLoanModal()}
                width={106}
                height={36}
                primary
                radius={8}
                text={t(LanguageType.Discover)}
              />
            </AppBlock>
          </AppBlock>
          <AppBlock row center space="between">
            {dataButton.map((item, index) => (
              <AppButton
                key={index}
                block
                white
                width={96}
                height={85}
                radius={12}
                style={styles.buttonStyle}>
                {item.icon}
                <AppText black maxWidth={80} size={9} regular numberOfLines={1}>
                  {item.title}
                </AppText>
                <AppText semiBold>{item.detail}</AppText>
              </AppButton>
            ))}
          </AppBlock>

          <AppText size={14} weight="600" mb={12} mt={16}>
            {t(LanguageType.Describe)}
          </AppText>
          <TouchableOpacity onPress={onSeeMore} activeOpacity={0.7}>
            <Text
              ref={textRef}
              numberOfLines={isSeeMore ? undefined : 3}
              onLayout={handleTextLayout}
              style={styles.description}>
              {data?.data?.description}
            </Text>

            {isButtonVisible && (
              <AppText center mt={8} primary>
                {isSeeMore ? t(LanguageType.Hide) : t(LanguageType.seeMore)}
              </AppText>
            )}
          </TouchableOpacity>
          <AppText size={14} weight="600" mb={12} mt={16}>
            {t(LanguageType.SuggestionsForYou)}
          </AppText>
          <SuggestCarComponent />
        </AppBlock>
      </ScrollView>
      <AppProcessingButton
        primary
        disabled={disable}
        processing={isLoadingOrder || isProcessing}
        onPress={onHandleCreate}
        text={textButton}
        width={404}
        height={44}
        mb={AppConstant.BOTTOM + bottom || 10}
      />
      {listImageBanner && (
        <ImageViewing
          images={listImageBanner}
          imageIndex={indexImageViewing}
          visible={visibleImage}
          onRequestClose={() => setIsVisibleImage(false)}
        />
      )}
      <HandleLoading isVisible={isLoading} />
      {isVisible && (
        <ModalSelectTypeBuy
          onChangeStatus={() => setIsOrder(false)}
          isVisible={isVisible}
          onClose={onToggleModal}
          onBought={onPay}
          onInstallment={() => onPay(enumTypeOrder.INSTALLMENT)}
        />
      )}

      <ModalLoanForm
        onChangeStatus={() => setIsOrder(false)}
        isVisible={showLoanModal}
        onClose={() => toggleLoanModal(orderData)}
        orderData={orderData}
      />
    </AppBlock>
  )
}

export default DetailCarScreen

const styles = StyleSheet.create({
  buttonStyle: {
    borderWidth: appSize(1),
    borderColor: light.black_06,
    paddingHorizontal: appSize(8),
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: appSize(8),
  },
  buttonCall: {
    width: appSize(89),
    height: appSize(28),
    borderRadius: appSize(8),
    borderWidth: 1,
    borderColor: light.call,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  imageCard: {
    position: 'absolute',
    zIndex: -1,
  },
  buttonTexting: {
    marginTop: appSize(8),
    width: appSize(89),
    height: appSize(28),
    borderRadius: appSize(8),
    borderWidth: 1,
    borderColor: light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  buttonTexting2: {
    width: appSize(89),
    height: appSize(28),
    borderRadius: appSize(8),
    borderWidth: 1,
    borderColor: light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: appSize(8),
  },
  root: {
    flexGrow: 1,
  },
  buttonBack: {
    padding: appSize(16),
    position: 'absolute',
    zIndex: 1,
    elevation: 1,
  },
  description: {
    color: light.black_00,
    fontSize: 14,
  },
})
