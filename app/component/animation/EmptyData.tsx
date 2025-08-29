import React from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function EmptyData({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return <Lottie style={[styles.container, containerStyle]} source={LottieImage.emptyData} autoPlay loop />
}
const styles = StyleSheet.create({
  container: {
    width: appSize(350),
    height: appSize(350),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})
