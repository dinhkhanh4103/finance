import React, {ReactNode} from 'react'
import {ViewToken} from 'react-native'
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated'

type ListItemProps = {
  children: ReactNode
  viewableItems: Animated.SharedValue<ViewToken[]>
  index: number
}

const ItemAnimationSmall = React.memo(({index, viewableItems, children}: ListItemProps) => {
  const rStyle = useAnimatedStyle(() => {
    // const isVisible = Boolean(
    //   viewableItems.value
    //     .filter(item => item.isViewable)
    //     .find(viewableItem => viewableItem.item.id === item.id),
    // )
    const isVisible = viewableItems.value.some(
      viewableItem => viewableItem.isViewable && viewableItem.item.id === index,
    )

    return {
      opacity: withTiming(isVisible ? 1 : 0),
      transform: [
        {
          scale: withTiming(isVisible ? 1 : 0.6),
        },
      ],
    }
  }, [])

  return <Animated.View style={rStyle}>{children}</Animated.View>
})

export {ItemAnimationSmall}
