import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function GPSAnimation({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return <Lottie style={[styles.lottieStyle, containerStyle]} source={LottieImage.GPS} autoPlay loop />
}
const styles = StyleSheet.create({
  lottieStyle: {
    width: appSize(428),
    height: appSize(250),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})
