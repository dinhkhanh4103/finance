import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function AnimationDanger({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return (
    <Lottie
      style={[styles.styleLoading, containerStyle]}
      source={LottieImage.animationDanger}
      autoPlay
      loop
    />
  )
}
const styles = StyleSheet.create({
  styleLoading: {
    width: appSize(200),
    height: appSize(200),
    elevation: 1,
    alignSelf: 'center',
  },
})
