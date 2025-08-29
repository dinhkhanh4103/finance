import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function Successfully({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return (
    <Lottie style={[styles.lottieStyle, containerStyle]} source={LottieImage.successfully} autoPlay loop />
  )
}
const styles = StyleSheet.create({
  lottieStyle: {
    width: appSize(428),
    height: appSize(428),
    marginBottom: 10,
    elevation: 1,
  },
})
