import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function TouchIdAnimation({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return <Lottie style={[styles.styleLoading, containerStyle]} source={LottieImage.touchId} autoPlay loop />
}
const styles = StyleSheet.create({
  styleLoading: {
    width: appSize(50),
    height: appSize(50),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})
