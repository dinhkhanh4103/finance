import {StyleSheet, TouchableOpacity, View} from 'react-native'
import React from 'react'
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import IconPlus from 'assets/icon/IconPlus'
import IconFile from 'assets/icon/IconFile'
import IconImage from 'assets/icon/IconImage'
import IconVideo from 'assets/icon/IconVideo'
import light from '@smileTech/theme/light'
type Props = {button1: () => void; button2: () => void; button3: () => void; button4: () => void}
const FirstType = ({button1, button2, button3, button4}: Props) => {
  const firstValue = useSharedValue(30)
  const secondValue = useSharedValue(30)
  const thirdValue = useSharedValue(30)
  const fourValue = useSharedValue(30)
  const isOpen = useSharedValue(false)
  const progress = useDerivedValue(() => (isOpen.value ? withTiming(1) : withTiming(0)))

  const handlePress = () => {
    const config = {
      easing: Easing.bezier(0.68, -0.6, 0.32, 1.6),
      duration: 500,
    }
    if (isOpen.value) {
      firstValue.value = withTiming(30, config)
      secondValue.value = withDelay(50, withTiming(30, config))
      thirdValue.value = withDelay(100, withTiming(30, config))
      fourValue.value = withDelay(150, withTiming(30, config))
    } else {
      firstValue.value = withDelay(200, withSpring(130))
      secondValue.value = withDelay(100, withSpring(210))
      thirdValue.value = withSpring(290)
      fourValue.value = withSpring(370)
    }
    isOpen.value = !isOpen.value
  }

  const firstIcon = useAnimatedStyle(() => {
    const scale = interpolate(firstValue.value, [30, 130], [0, 1], Extrapolate.CLAMP)

    return {
      bottom: firstValue.value - 80,
      transform: [{scale: scale}],
    }
  })

  const secondIcon = useAnimatedStyle(() => {
    const scale = interpolate(secondValue.value, [30, 210], [0, 1], Extrapolate.CLAMP)

    return {
      bottom: secondValue.value - 110,
      transform: [{scale: scale}],
    }
  })

  const thirdIcon = useAnimatedStyle(() => {
    const scale = interpolate(thirdValue.value, [30, 290], [0, 1], Extrapolate.CLAMP)

    return {
      bottom: thirdValue.value - 140,
      transform: [{scale: scale}],
    }
  })
  const fourIcon = useAnimatedStyle(() => {
    const scale = interpolate(fourValue.value, [30, 350], [0, 1], Extrapolate.CLAMP)

    return {
      bottom: fourValue.value - 200,
      transform: [{scale: scale}],
    }
  })

  const plusIcon = useAnimatedStyle(() => ({
    transform: [{rotate: `${progress.value * 45}deg`}],
  }))

  return (
    <View style={styles.container}>
      {/* <Animated.View style={[styles.contentContainer, fourIcon]}>
        <TouchableOpacity onPress={button4}>
          <IconFile width={32} />
        </TouchableOpacity>
      </Animated.View> */}
      <Animated.View style={[styles.contentContainer, thirdIcon]}>
        <TouchableOpacity onPress={button4}>
          <IconFile width={32} />
          {/* <IconCamera width={32} /> */}
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.contentContainer, secondIcon]}>
        <TouchableOpacity onPress={button2}>
          <IconVideo width={32} />
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.contentContainer, firstIcon]}>
        <TouchableOpacity onPress={button1}>
          <IconImage width={32} />
        </TouchableOpacity>
      </Animated.View>
      <TouchableOpacity onPress={handlePress}>
        <Animated.View style={plusIcon}>
          <IconPlus />
        </Animated.View>
      </TouchableOpacity>
    </View>
  )
}

export default FirstType

const styles = StyleSheet.create({
  container: {
    paddingBottom: appSize(AppConstant.IS_IOS ? 10 : 13),
    paddingLeft: appSize(10),
  },
  contentContainer: {
    position: 'absolute',
    bottom: appSize(30),
    paddingRight: appSize(25),
    paddingVertical: appSize(10),
    width: appSize(50),
    height: appSize(50),
    borderRadius: appSize(50),
    backgroundColor: light.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: appSize(22),
  },
})
