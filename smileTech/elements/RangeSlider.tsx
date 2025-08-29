import {StyleSheet, View, TextInput} from 'react-native'
import React from 'react'
import {PanGestureHandler} from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  useAnimatedProps,
  runOnJS,
} from 'react-native-reanimated'
import light from '@smileTech/theme/light'
import {appSize} from '@smileTech/config/AppConstant'
type props = {
  sliderWidth: number
  min: number
  max: number
  step: any
  onValueChange: (a: any) => void
  initValue?: {min: number; max: number}
}
const RangeSlider = ({sliderWidth, min, max, step, onValueChange, initValue}: props) => {
  const position = useSharedValue(initValue?.min ? ((initValue.min - min) / (max - min)) * sliderWidth : 0)
  const position2 = useSharedValue(
    initValue?.max ? ((initValue?.max - min) / (max - min)) * sliderWidth : sliderWidth,
  )
  const opacity = useSharedValue(0)
  const opacity2 = useSharedValue(0)
  const zIndex = useSharedValue(0)
  const zIndex2 = useSharedValue(0)

  const stepWidth = (max - min) / step
  const numberOfSteps = sliderWidth / stepWidth

  console.log('position2', position2.value)

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = position.value
    },
    onActive: (e, ctx) => {
      opacity.value = 1
      if (ctx.startX + e.translationX < 0) {
        position.value = 0
      } else if (ctx.startX + e.translationX > position2.value) {
        position.value = position2.value
        zIndex.value = 1
        zIndex2.value = 0
      } else {
        position.value = ctx.startX + e.translationX
      }
    },
    onEnd: () => {
      opacity.value = 0
      runOnJS(onValueChange)({
        min: min + Math.floor(position.value / (sliderWidth / ((max - min) / step))) * step,
        max: min + Math.floor(position2.value / numberOfSteps) * step,
      })
    },
  })

  const gestureHandler2 = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startX = position2.value
    },
    onActive: (e, ctx) => {
      opacity2.value = 1
      if (ctx.startX + e.translationX > sliderWidth) {
        position2.value = sliderWidth
      } else if (ctx.startX + e.translationX < position.value) {
        position2.value = position.value
        zIndex.value = 0
        zIndex2.value = 1
      } else {
        position2.value = ctx.startX + e.translationX
      }
    },
    onEnd: () => {
      opacity2.value = 0
      runOnJS(onValueChange)({
        min: min + Math.floor(position.value / (sliderWidth / ((max - min) / step))) * step,
        max: min + Math.floor(position2.value / (sliderWidth / ((max - min) / step))) * step,
      })
    },
  })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: position.value}],
    zIndex: zIndex.value,
  }))

  const animatedStyle2 = useAnimatedStyle(() => ({
    transform: [{translateX: position2.value}],
    zIndex: zIndex2.value,
  }))

  const opacityStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }))

  const opacityStyle2 = useAnimatedStyle(() => ({
    opacity: opacity2.value,
  }))

  const sliderStyle = useAnimatedStyle(() => ({
    transform: [{translateX: position.value}],
    width: position2.value - position.value,
  }))

  const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
  const minLabelText = useAnimatedProps(() => ({
    text: `$${min + Math.floor(position.value / (sliderWidth / ((max - min) / step))) * step}`,
  }))
  const maxLabelText = useAnimatedProps(() => ({
    text: `$${min + Math.floor(position2.value / (sliderWidth / ((max - min) / step))) * step}`,
  }))
  return (
    <View style={[styles.sliderContainer, {width: sliderWidth}]}>
      <View style={[styles.sliderBack, {width: sliderWidth}]} />
      <Animated.View style={[sliderStyle, styles.sliderFront]} />
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={[animatedStyle, styles.thumb]}>
          {/* <Animated.View style={[opacityStyle, styles.label]}>
            <AnimatedTextInput
              style={styles.labelText}
              animatedProps={minLabelText}
              editable={false}
              defaultValue={'0'}
            />
          </Animated.View> */}
        </Animated.View>
      </PanGestureHandler>
      <PanGestureHandler onGestureEvent={gestureHandler2}>
        <Animated.View style={[animatedStyle2, styles.thumb]}>
          {/* <Animated.View style={[opacityStyle2, styles.label]}>
            <AnimatedTextInput
              style={styles.labelText}
              animatedProps={maxLabelText}
              editable={false}
              defaultValue={'0'}
            />
          </Animated.View> */}
        </Animated.View>
      </PanGestureHandler>
    </View>
  )
}

export default RangeSlider

const styles = StyleSheet.create({
  sliderContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
  },
  sliderBack: {
    height: appSize(1),
    backgroundColor: light.black6,
    borderRadius: 20,
  },
  sliderFront: {
    height: appSize(2),
    backgroundColor: light.primary,
    borderRadius: 20,
    position: 'absolute',
  },
  thumb: {
    left: -10,
    width: 24,
    height: 12,
    position: 'absolute',
    backgroundColor: 'white',
    borderColor: light.primary,
    borderWidth: 1,
    borderRadius: appSize(8),
  },
  label: {
    position: 'absolute',
    top: -40,
    bottom: 20,
    backgroundColor: 'black',
    borderRadius: 5,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelText: {
    color: 'white',
    padding: 5,
    fontWeight: 'bold',
    fontSize: 14,
    width: '100%',
  },
})
