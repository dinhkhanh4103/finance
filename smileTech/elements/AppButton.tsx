import {isUndefined} from 'lodash'
import RippleTouchable from '@starling-tech/ripple-touchable'

import React, {ReactNode, useEffect, useRef, useState} from 'react'
import {Animated, Platform, StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {ActivityIndicator, useTheme} from 'react-native-paper'
import {appSize} from '../config/AppConstant'
import light from '../theme/light'
import {sizes} from '../theme/theming'

import AppText from './AppText'
import Colors from 'assets/colors/Colors'

export interface ButtonsProps {
  onPress?: () => void
  style?: StyleProp<ViewStyle>
  children?: ReactNode
  block?: boolean
  processing?: boolean
  disabled?: boolean
  radius?: number
  primary?: boolean
  white?: boolean
  default?: boolean
  width?: number
  height?: number
  text?: string
  textColor?: string
  textDisabledColor?: string
  textStyle?: TextStyle
  disabledStyle?: ViewStyle
  background?: string
  rippleColor?: string
  rippleOpacity?: number
  rippleDuration?: number
  rippleSize?: number
  rippleContainerBorderRadius?: number
  rippleCentered?: boolean
  rippleSequential?: boolean
  rippleFades?: boolean
  mh?: number
  mv?: number
  ml?: number
  mr?: number
  mt?: number
  mb?: number
}

export const getMarginStyle = (props: ButtonsProps) => ({
  ...(props.mh !== undefined && {marginHorizontal: appSize(props.mh)}),
  ...(props.mv !== undefined && {marginVertical: appSize(props.mv)}),
  ...(props.mt !== undefined && {marginTop: appSize(props.mt)}),
  ...(props.mr !== undefined && {marginRight: appSize(props.mr)}),
  ...(props.ml !== undefined && {marginLeft: appSize(props.ml)}),
  ...(props.mb !== undefined && {marginBottom: appSize(props.mb)}),
})

function AppButton(props: ButtonsProps) {
  const radius = props.radius !== undefined ? appSize(props.radius) : sizes.radius

  const style: StyleProp<ViewStyle | TextStyle> = [
    styles.button,
    (props.block && styles.block) || styles.normal,
    props.primary && {backgroundColor: Colors.primary},
    props.white && {backgroundColor: Colors.white, borderWidth: appSize(1), borderColor: light.primary},

    // props.white && {backgroundColor: Colors.white},
    props.default && {width: undefined, height: undefined},
    // (props?.radius && {borderRadius: appSize(props.radius)}) || undefined,
    (props.background && {backgroundColor: props.background}) || undefined,
    getMarginStyle(props),
    (props.width && {width: appSize(props.width)}) || undefined,
    (props.height && {height: appSize(props.height)}) || undefined,
    {borderRadius: radius},
    props.style,
    props.disabled && {
      backgroundColor: '#e0e0e0',
      ...props.disabledStyle,
    },
  ]

  return (
    <RippleTouchable
      {...props}
      rippleContainerBorderRadius={radius}
      // borderRadius={props.radius}
      onPress={props.onPress ? props.onPress : undefined}
      style={style}>
      {props.children || (
        <AppText
          style={{
            ...styles.btnText,
            ...props.textStyle,
            ...(props.white && {color: light.primary}),
            ...(props.textColor && {color: props.textColor}),
            ...(props.disabled && styles.btnTextDisabled),
            ...(props.disabled && props.textDisabledColor && {color: props.textDisabledColor}),
          }}>
          {props.text || ''}
        </AppText>
      )}
    </RippleTouchable>
  )
}

export type LoadingButtonsProps = {
  width: number
  height?: number
  forceDisableLoading?: number
  confirm?: boolean
} & ButtonsProps

export function AppProcessingButton(props: LoadingButtonsProps) {
  const borderRadius = props.radius !== undefined ? appSize(props.radius) : appSize(12)

  const widthAnim = useRef(new Animated.Value(appSize(props.width))).current
  const radiusAnim = useRef(new Animated.Value(props.radius ? appSize(props.radius) : 0)).current

  const [isLoading, setIsLoading] = useState(false)

  const {processing, height} = props

  // consoleLog('AppProcessingButton renderBtn:', props);

  useEffect(() => {
    if (!processing || props.forceDisableLoading) {
      Animated.parallel([
        Animated.timing(widthAnim, {
          toValue: appSize(props.width),
          duration: 400,
          useNativeDriver: false,
        }),
        Animated.timing(radiusAnim, {
          toValue: borderRadius,
          duration: 400,
          useNativeDriver: false,
        }),
      ]).start()
      setIsLoading(false)
    }
    if (props?.confirm && processing) {
      Animated.parallel([
        Animated.timing(widthAnim, {
          toValue: height ? height : Platform.OS === 'ios' ? 60 : 50,
          duration: 400,
          useNativeDriver: false,
        }),
        Animated.timing(radiusAnim, {
          toValue: 99,
          duration: 400,
          useNativeDriver: false,
        }),
      ]).start()
      setIsLoading(true)
    }
  }, [
    borderRadius,
    processing,
    props.width,
    radiusAnim,
    widthAnim,
    props.forceDisableLoading,
    props?.confirm,
    height,
  ])

  const onPress = () => {
    if (props.onPress) {
      if (!props?.confirm) {
        setIsLoading(true)
        Animated.parallel([
          Animated.timing(widthAnim, {
            toValue: height ? height : Platform.OS === 'ios' ? 60 : 50,
            duration: 400,
            useNativeDriver: false,
          }),
          Animated.timing(radiusAnim, {
            toValue: 99,
            duration: 400,
            useNativeDriver: false,
          }),
        ]).start(props.onPress)
      } else {
        props.onPress()
      }
    }
  }

  const buttonBlock = props.block && styles.block
  const buttonStyle = buttonBlock || styles.normal
  const primaryStyle = props.primary && {
    backgroundColor: Colors.primary,
  }
  const defaultStyle = props.default && {width: undefined, height: undefined}
  const disabledStyle = props.disabled && {
    backgroundColor: '#e0e0e0',
  }
  const children = isLoading ? (
    <ActivityIndicator animating color={props.textColor || '#FFF'} />
  ) : (
    props.children || (
      <AppText
        style={[
          styles.btnText,
          props.textStyle,
          (props.textColor && {color: props.textColor}) || undefined,
          props.disabled && styles.btnTextDisabled,
        ]}>
        {props.text || ''}
      </AppText>
    )
  )
  return (
    <Animated.View
      style={[
        {
          width: widthAnim,
          borderRadius: radiusAnim,
        },
        getMarginStyle(props),
        styles.animated,
      ]}>
      <RippleTouchable
        rippleContainerBorderRadius={borderRadius}
        disabled={props.disabled || props.processing || false}
        onPress={onPress}
        style={[
          styles.button,
          buttonStyle,
          primaryStyle,
          defaultStyle,
          props.style,
          props.disabledStyle,
          (height && {height: appSize(height)}) || undefined,
          (props.background && {backgroundColor: props.background}) || undefined,
          {width: appSize(props.width), borderRadius},
          disabledStyle,
        ]}>
        {children}
      </RippleTouchable>
    </Animated.View>
  )
}

export function RippleButton(props: ButtonsProps) {
  const theme = useTheme()
  const buttonBlock = props.block && styles.block
  const buttonStyle = buttonBlock || styles.normal
  const radiusStyle = !isUndefined(props.radius) && {
    borderRadius: props.radius,
  }
  const primaryStyle = props.primary && {
    backgroundColor: theme.colors.primary,
  }
  const defaultStyle = props.default && {width: undefined, height: undefined}
  const disabledStyle = props.disabled && {
    backgroundColor: '#e0e0e0',
    color: '#000',
    ...props.disabledStyle,
  }
  return (
    <RippleTouchable
      {...props}
      rippleContainerBorderRadius={props.radius}
      onPress={props.onPress ? props.onPress : undefined}
      style={[buttonStyle, primaryStyle, radiusStyle, defaultStyle, props.style, disabledStyle]}>
      {props.children || (
        <AppText
          style={{
            ...styles.btnText,
            ...props.textStyle,
            ...(props.textColor && {color: props.textColor}),
            ...((props.background && {backgroundColor: props.background}) || undefined),
            ...(props.disabled && styles.btnTextDisabled),
            ...(props.disabled && props.textDisabledColor && {color: props.textDisabledColor}),
          }}>
          {props.text || ''}
        </AppText>
      )}
    </RippleTouchable>
  )
}

export default AppButton

const styles = StyleSheet.create({
  animated: {
    alignItems: 'center',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  block: {
    // flex: 1,
    width: '100%',
  },
  btnText: {
    color: light.white,
    fontSize: sizes.buttonText,
    fontWeight: 'bold',
  },
  btnTextDisabled: {color: light.buttonDisabledText},
  button: {
    alignItems: 'center',
    alignSelf: 'center',
    // backgroundColor: 'white',
    // borderRadius: 10,
    height: sizes.buttonHeight,
    justifyContent: 'center',
  },
  normal: {
    width: 237,
  },
})
