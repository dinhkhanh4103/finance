import React from 'react'
import {Animated, Easing, StyleSheet} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {useTranslation} from 'react-i18next'

import IconLocationGradient from 'assets/icon/IconLocationGradient'
import Images from 'assets/image/Images'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const TransactionPointLoadingScreen = () => {
  const {t} = useTranslation()
  const spinValue = new Animated.Value(0)

  // First set up animation
  Animated.loop(
    Animated.timing(spinValue, {
      toValue: 1,
      duration: 3000,
      easing: Easing.linear, // Easing is an additional import from react-native
      useNativeDriver: true, // To make use of native driver for performance
    }),
  ).start()

  // Next, interpolate beginning and end values (in this case 0 and 1)
  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  })

  return (
    <LinearGradient colors={['#C7D8FF', '#FFF', '#FFF', '#E4FDFF']} useAngle={true} angle={239}>
      <AppBlock style={styles.container}>
        <AppBlock>
          <Animated.Image
            style={[{transform: [{rotate: spin}]}, styles.loading]}
            source={Images.IconGradientLoading}
          />
          <AppBlock style={styles.locationIcon}>
            <IconLocationGradient width={150} />
          </AppBlock>
        </AppBlock>
        <AppText color={light.primary_1} size={30} weight={'600'} mt={16}>
          {t(LanguageType.TransactionPoint as never)}
        </AppText>
      </AppBlock>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    height: AppConstant.HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {
    width: appSize(320),
    height: appSize(320),
  },
  locationIcon: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    top: appSize(58),
  },
})

export default TransactionPointLoadingScreen
