import React from 'react'
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
import {useTranslation} from 'react-i18next'

export default function SayHello({containerStyle}: {containerStyle?: StyleProp<ViewStyle>}) {
  const {t} = useTranslation()
  return (
    <View style={[styles.container, containerStyle]}>
      <Lottie
        style={[styles.lottie, {transform: [{scaleX: -1}]}]}
        source={LottieImage.sayHello}
        autoPlay
        loop
      />
      <Text style={styles.textChat}>{t('chatSuggest')}</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  textChat: {
    fontWeight: '500',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 12,
    transform: [{scaleX: -1}]
  },
  lottie: {
    width: 170,
    height: 170,
    marginBottom: 10,
    elevation: 1,
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: appSize(25),
    flexGrow: 1,
  },
})
