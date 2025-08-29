import React, {ReactNode} from 'react'
import ReactNativeModal from 'react-native-modal'
import Lottie from 'lottie-react-native'
import LottieImage from 'assets/LottieFiles/LottieImage'
import {appSize} from '@smileTech/config/AppConstant'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import AppText from '@smileTech/elements/AppText'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'

const HandleCheckCodePush = ({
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
    backdropOpacity={0.4}
    style={style}
    useNativeDriver
    animationIn="fadeIn"
    animationOut="fadeOut"
    hideModalContentWhileAnimating>
    <AppBlock center middle background={light.white} radius={24} mh={40} pv={20}>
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
      <AppText size={20} mt={20} center bold>
        {text}
      </AppText>
    </AppBlock>
  </ReactNativeModal>
)
const styles = StyleSheet.create({
  lottieStyle: {
    width: appSize(100),
    height: appSize(100),
    marginBottom: 10,
    elevation: 1,
    alignSelf: 'center',
  },
})

export default HandleCheckCodePush
