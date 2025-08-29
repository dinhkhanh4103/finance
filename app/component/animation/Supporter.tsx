import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function Supporter({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return <Lottie style={[styles.styleLoading, containerStyle]} source={LottieImage.supporter} autoPlay loop />
}
const styles = StyleSheet.create({
  styleLoading: {
    width: appSize(80),
    height: appSize(80),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})
