import React, {useRef} from 'react'
import {
  Animated,
  ListRenderItemInfo,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

interface IosPickerProps {
  data: string[]
  itemHeight?: number
  onIndexChange: (index: number) => void
  selectedIndex?: number
  onClose: (index: any) => void
}
const IosPicker = (props: IosPickerProps) => {
  const {data, itemHeight = 44, onIndexChange, selectedIndex, onClose} = props

  const scrollY = useRef(new Animated.Value(0)).current

  const renderItem = ({item, index}: ListRenderItemInfo<string>) => {
    const inputRange = [(index - 2) * itemHeight, (index - 1) * itemHeight, index * itemHeight]
    const scale = scrollY.interpolate({
      inputRange,
      outputRange: [1, 1, 1],
    })
    const opacity = scrollY.interpolate({
      inputRange,
      outputRange: [0.5, 1, 0.5],
    })

    return (
      <Animated.View style={[{height: itemHeight, opacity, transform: [{scale}]}, styles.animatedContainer]}>
        <TouchableOpacity onPress={() => onClose(index - 1)} style={styles.item}>
          <AppText style={styles.pickerItem}>{item}</AppText>
        </TouchableOpacity>
      </Animated.View>
    )
  }
  const modifiedItems = ['', ...data, '']

  const momentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y
    const index = Math.round(y / itemHeight)
    onIndexChange(index)
  }

  const onScroll = Animated.event(
    [
      {
        nativeEvent: {
          contentOffset: {
            y: scrollY,
          },
        },
      },
    ],
    {useNativeDriver: true},
  )

  const getItemLayout = (_, index) => ({
    length: itemHeight,
    offset: itemHeight * index,
    index,
  })

  return (
    <AppBlock style={{height: itemHeight * 3}}>
      <Animated.FlatList
        initialScrollIndex={selectedIndex}
        data={modifiedItems}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        onMomentumScrollEnd={momentumScrollEnd}
        scrollEventThrottle={16}
        onScroll={onScroll}
        getItemLayout={getItemLayout}
      />
      <AppBlock
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        height={1}
        background={light.black_06}
        style={[styles.indicatorHolder, {top: itemHeight}]}
      />
      <AppBlock
        width={AppConstant.WIDTH_MARGIN_HORIZONTAL}
        height={1}
        background={light.black_06}
        style={[styles.indicatorHolder, {top: itemHeight * 2}]}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  indicatorHolder: {
    position: 'absolute',
  },
  animatedContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerItem: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    textAlignVertical: 'center',
    color: light.linear_02,
  },
  item: {
    width: '100%',
  },
})

export default IosPicker
