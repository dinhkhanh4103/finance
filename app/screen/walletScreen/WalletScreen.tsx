import React, {useRef} from 'react'
import AppBlock, {keyExtractor} from '@smileTech/elements/AppBlock'
import {Animated, FlatList, StyleSheet, ViewToken} from 'react-native'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppButton from '@smileTech/elements/AppButton'
import AppImage from '@smileTech/elements/AppImage'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'

import {useSharedValue} from 'react-native-reanimated'
import {ItemAnimationSmall} from 'app/component/itemAnimation/ItemAnimationSmall'
import DataUtils from '@smileTech/utils/DataUtils'
import moment from 'moment'
import HeaderMain from 'app/component/headerMain/HeaderMain'
import {developing} from 'app/component/alert/alertDeveloping'
import HeaderWallet from './component/HeaderWalletScreen'
import {ShowNumberBank} from '../creditScreen/component/HeaderCredit'

const WalletScreen = () => {
  const data = new Array(50).fill(0).map((_, index) => ({id: index}))
  const viewableItems = useSharedValue<ViewToken[]>([])
  const scrollOffset = useRef(new Animated.Value(0)).current
  const height = scrollOffset?.interpolate({
    inputRange: [0, 200],
    outputRange: [appSize(220), appSize(140)],
    extrapolate: 'clamp',
  })
  const opacity = scrollOffset?.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

  const renderItem = ({index}: {index: number}) => (
    <ItemAnimationSmall index={index} viewableItems={viewableItems}>
      {/* <MotiView
        from={{opacity: 0, translateX: 0}}
        animate={{opacity: 1, translateX: 0}}
        transition={{delay: 100 + index * 100}}> */}
      <AppButton
        block
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        height={72}
        style={styles.itemStyle}
        onPress={developing}>
        <AppBlock row center>
          <AppImage
            width={48}
            height={48}
            radius={48}
            source={DataUtils.getImageUrl(
              'https://play-lh.googleusercontent.com/mVrfIXxFLMO7hb3IrY4YRwKRJyXAaJ3X7ST3Qs2VkCQezDRxx1AMCtTCVAYK5hHHKqQ',
            )}
          />
          <AppBlock ml={12}>
            <AppText black size={14}>
              Vũ Thị Thu
            </AppText>
            <AppText color={light.borderInput}>{moment().format('hh:mm a')}</AppText>
          </AppBlock>
        </AppBlock>
        <AppText color={light.danger}>- {CurrencyFormatter(75000, ' VND')}</AppText>
      </AppButton>
      {/* </MotiView> */}
    </ItemAnimationSmall>
  )

  return (
    <AppBlock flex background={light.white}>
      {/* todo: chỗ này cần sử lí lại hàm phân trang */}

      <FlatList
        showsVerticalScrollIndicator={false}
        keyExtractor={keyExtractor}
        data={data}
        onViewableItemsChanged={({viewableItems: vItems}) => {
          viewableItems.value = vItems
        }}
        contentContainerStyle={{paddingTop: appSize(218)}}
        onScroll={Animated.event([{nativeEvent: {contentOffset: {y: scrollOffset}}}], {
          useNativeDriver: false,
        })}
        ListHeaderComponent={<HeaderWallet />}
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
        <HeaderMain>
          <Animated.View
            style={{
              width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
              opacity,
            }}>
            <ShowNumberBank />
          </Animated.View>
        </HeaderMain>
      </Animated.View>
    </AppBlock>
  )
}

export default WalletScreen

const styles = StyleSheet.create({
  animationStyle: {
    width: AppConstant.WIDTH,
    position: 'absolute',
    overflow: 'hidden',
    borderRadius: appSize(24),
  },
  itemStyle: {
    backgroundColor: light.white,
    flexDirection: 'row',
    borderBottomWidth: appSize(1),
    borderBottomColor: light.black6,
    paddingHorizontal: appSize(8),
    justifyContent: 'space-between',
  },
})
