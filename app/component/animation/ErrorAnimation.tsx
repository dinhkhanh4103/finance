import React from 'react'
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
export default function ErrorAnimation({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Lottie style={styles.lottie} source={LottieImage.error} autoPlay loop />
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
    paddingHorizontal: appSize(25),
  },
  lottie: {
    width: appSize(350),
    height: appSize(350),
    marginBottom: 10,
    elevation: 1,
  },
})
