import React, {ReactNode} from 'react'
import ReactNativeModal from 'react-native-modal'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import AppText from '@smileTech/elements/AppText'

const HandleLoading = ({
  isVisible,
  style,
  animated,
  text,
}: {
  isVisible: boolean
  style?: StyleProp<ViewStyle>
  animated?: ReactNode
  text?: string
}) => (
  <ReactNativeModal
    statusBarTranslucent
    isVisible={isVisible}
    backdropOpacity={text ? 0.8 : 0.2}
    style={style}
    useNativeDriver
    animationIn="fadeIn"
    animationOut="fadeOut"
    hideModalContentWhileAnimating>
    {animated ?? (
      <Lottie
        style={styles.lottieStyle}
        speed={1}
        source={LottieImage.loading}
        autoPlay
        loop={true}
        useNativeLooping
      />
    )}
    {text ? (
      <AppText size={25} mt={20} center bold white>
        {text}
      </AppText>
    ) : null}
  </ReactNativeModal>
)
const styles = StyleSheet.create({
  lottieStyle: {
    width: appSize(50),
    height: appSize(50),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})

export default HandleLoading
