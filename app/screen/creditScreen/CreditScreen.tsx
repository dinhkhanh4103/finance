import React, {useCallback, useRef} from 'react'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import {Animated, FlatList, StyleSheet, TouchableOpacity, ViewToken} from 'react-native'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

import {useSharedValue} from 'react-native-reanimated'
import HeaderCredit from './component/HeaderCredit'
import HeaderMain from 'app/component/headerMain/HeaderMain'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import CircleProgressBar from 'app/screen/creditScreen/component/CircleProgressBar'
import SvgRadarChart from 'app/screen/creditScreen/component/SvgRadarChart'
import IconSupportPurchase from 'assets/icon/IconSupportPurchase'
import IconCard from 'assets/icon/IconCard'
import IconConfirmUser from 'assets/icon/IconConfirmUser'
import IconService from 'assets/icon/IconService'
import {useGetMyPoint} from 'app/api/pointCredit/pointCredit'
import HandleLoading from 'app/component/modal/HandleLoading'
import ErrorAnimation from 'app/component/animation/ErrorAnimation'

const CreditScreen = () => {
  const {t} = useTranslation()
  const {data, isLoading, isError, refetch} = useGetMyPoint()
  const viewableItems = useSharedValue<ViewToken[]>([])
  const scrollOffset = useRef(new Animated.Value(0)).current

  const height = scrollOffset?.interpolate({
    inputRange: [0, 200],
    outputRange: [appSize(400), appSize(140)],
    extrapolate: 'clamp',
  })
  const opacity = scrollOffset?.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

  // Sử dụng useCallback để đảm bảo onViewableItemsChanged không thay đổi
  const onViewableItemsChanged = useCallback(({viewableItems: vItems}: any) => {
    viewableItems.value = vItems
  }, [])

  const CHART_SIZE = 312
  const renderItem = () => (
    <AppBlock height={500} padding={AppConstant.APP_ALIGNMENT_DEFAULT}>
      <AppText mb={12} size={16} weight={'600'}>
        {t(LanguageType.Overview as never)}
      </AppText>
      <AppBlock center middle height={AppConstant.WIDTH_MARGIN_HORIZONTAL - 20}>
        <AppBlock width={CHART_SIZE} height={CHART_SIZE}>
          <SvgRadarChart
            radarData={[
              data?.data?.credit_point ?? 0,
              data?.data?.authenticate_point ?? 0,
              data?.data?.service_point ?? 0,
              data?.data?.car_buying_selling_point ?? 0,
            ]}
            size={CHART_SIZE}
          />
          {/* <SvgRadarChart radarData={[100, 20, 30, 50]} size={CHART_SIZE} /> */}
        </AppBlock>

        <AppBlock style={[styles.absolute, styles.top0, styles.left0]}>
          <AppText color={light.primary_3} size={20} weight={'600'}>{`${data?.data?.total_point} ${t(
            LanguageType.point as never,
          )}`}</AppText>
        </AppBlock>

        <AppBlock style={[styles.absolute, styles.top0, styles.labelItem]}>
          <IconConfirmUser width={24} />
          <AppText>{t(LanguageType.Verify as never)}</AppText>
        </AppBlock>

        <AppBlock style={[styles.absolute, styles.right0, styles.labelItem]}>
          <IconCard width={24} />
          <AppText>{t(LanguageType.Credit as never)}</AppText>
        </AppBlock>

        <AppBlock style={[styles.absolute, styles.bottom0, styles.labelItem]}>
          <IconSupportPurchase width={24} />
          <AppText>{t(LanguageType.buySellCar as never)}</AppText>
        </AppBlock>

        <AppBlock style={[styles.absolute, styles.left0, styles.labelItem]}>
          <IconService width={24} />
          <AppText>{t(LanguageType.Service as never)}</AppText>
        </AppBlock>
      </AppBlock>
    </AppBlock>
  )
  if (isLoading) {
    return <HandleLoading isVisible={true} />
  } else if (isError) {
    return (
      <TouchableOpacity style={styles.rootError} onPress={() => refetch()}>
        <ErrorAnimation />
      </TouchableOpacity>
    )
  } else {
    return (
      <AppBlock flex background={light.white}>
        <FlatList
          showsVerticalScrollIndicator={false}
          keyExtractor={keyExtractor}
          data={[0]}
          // onViewableItemsChanged={({viewableItems: vItems}) => {
          //   viewableItems.value = vItems
          // }}
          // Sử dụng onViewableItemsChanged từ useCallback
          onViewableItemsChanged={onViewableItemsChanged}
          contentContainerStyle={{paddingTop: appSize(380)}}
          onScroll={Animated.event([{nativeEvent: {contentOffset: {y: scrollOffset}}}], {
            useNativeDriver: false,
          })}
          ListHeaderComponent={<HeaderCredit />}
          renderItem={renderItem}
          ListFooterComponent={<AppBlock height={100} />}
          scrollEventThrottle={1}
        />

        <Animated.View
          style={[
            styles.animationStyle,
            {
              height,
            },
          ]}>
          <HeaderMain linearBackgroundColors={['#C2E9FF', '#528DFF']}>
            <Animated.View
              style={{
                width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
                opacity,
              }}>
              <CreditScore />

              <CircleProgressBar total_point={data?.data?.total_point} status={data?.data?.status} />
            </Animated.View>
          </HeaderMain>
        </Animated.View>
      </AppBlock>
    )
  }
}

const CreditScore = () => {
  const {t} = useTranslation()
  return (
    <AppBlock center pt={16}>
      <AppText color={light.primary_3} size={26} weight={'600'} height={50} style={styles.textShadow}>
        {t(LanguageType.CreditScore as never)
          .toString()
          .toUpperCase()}
      </AppText>
    </AppBlock>
  )
}

export default CreditScreen

const styles = StyleSheet.create({
  rootError: {
    backgroundColor: light.white,
    flex: 1,
  },
  animationStyle: {
    width: AppConstant.WIDTH,
    position: 'absolute',
    overflow: 'hidden',
    borderRadius: appSize(24),
  },
  textShadow: {
    textShadowColor: 'white',
    textShadowRadius: 10,
    textShadowOffset: {
      width: 0,
      height: 0,
    },
  },
  absolute: {
    position: 'absolute',
  },
  top0: {
    top: 0,
  },
  bottom0: {
    bottom: 0,
  },
  right0: {
    right: 0,
  },
  left0: {
    left: 0,
  },
  labelItem: {
    alignItems: 'center',
  },
})
