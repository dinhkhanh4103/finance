import React, {ReactNode, useEffect, useRef, useState} from 'react'
import {Animated, Platform, StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import {ActivityIndicator, useTheme} from 'react-native-paper'
import {appSize} from '../config/AppConstant'
import light from '../theme/light'
import {sizes} from '../theme/theming'
import RippleTouchable from '@starling-tech/ripple-touchable'

import AppText from './AppText'

type ButtonsProps = {
  onPress?: () => void
  style?: StyleProp<ViewStyle>
  children?: ReactNode
  block?: boolean
  processing?: boolean
  disabled?: boolean
  radius?: number
  primary?: boolean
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

const getMarginStyle = (props: ButtonsProps) => ({
  ...(props.mh !== undefined && {marginHorizontal: appSize(props.mh)}),
  ...(props.mv !== undefined && {marginVertical: appSize(props.mv)}),
  ...(props.mt !== undefined && {marginTop: appSize(props.mt)}),
  ...(props.mr !== undefined && {marginRight: appSize(props.mr)}),
  ...(props.ml !== undefined && {marginLeft: appSize(props.ml)}),
  ...(props.mb !== undefined && {marginBottom: appSize(props.mb)}),
})

function AppGradientButton(props: ButtonsProps) {
  const theme = useTheme()

  const radius = props.radius !== undefined ? appSize(props.radius) : sizes.radius

  const style: StyleProp<ViewStyle | TextStyle> = [
    styles.button,
    (props.block && styles.block) || styles.normal,
    props.primary && {backgroundColor: theme.colors.primary},
    props.default && {width: undefined, height: undefined},
    (props.background && {backgroundColor: props.background}) || undefined,
    getMarginStyle(props),
    (props.width && {width: appSize(props.width)}) || undefined,
    (props.height && {height: appSize(props.height)}) || undefined,
    {borderRadius: radius, width: '100%'},
    props.disabled && {
      backgroundColor: '#e0e0e0',
      ...props.disabledStyle,
    },
  ]

  const buttonProps = {...props, style: undefined}
  return (
    <LinearGradient
      colors={light.gradient}
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      style={[
        {
          borderRadius: radius,
        },
        props.style,
      ]}>
      <RippleTouchable
        {...buttonProps}
        rippleContainerBorderRadius={radius}
        onPress={props.onPress ? props.onPress : undefined}
        style={style}>
        {props.children || (
          <AppText
            style={{
              ...styles.btnText,
              ...props.textStyle,
              ...(props.textColor && {color: props.textColor}),
              ...(props.disabled && styles.btnTextDisabled),
              ...(props.disabled && props.textDisabledColor && {color: props.textDisabledColor}),
            }}>
            {props.text || ''}
          </AppText>
        )}
      </RippleTouchable>
    </LinearGradient>
  )
}

export type LoadingButtonsProps = {
  width: number
  height?: number
  forceDisableLoading?: number
  confirm?: boolean
} & ButtonsProps

export function AppGradientProcessingButton(props: LoadingButtonsProps) {
  const borderRadius = props.radius !== undefined ? appSize(props.radius) : 10

  const widthAnim = useRef(new Animated.Value(appSize(props.width))).current
  const radiusAnim = useRef(new Animated.Value(props.radius ? appSize(props.radius) : 0)).current

  const [isLoading, setIsLoading] = useState(false)

  const {processing, height} = props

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
          toValue: 999,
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
            toValue: 999,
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
    <Animated.View style={[styles.container, props.style, {borderRadius: radiusAnim, width: widthAnim}]}>
      <LinearGradient colors={light.gradient} start={{x: 0, y: 0}} end={{x: 0, y: 1}}>
        <Animated.View
          style={[
            {
              width: widthAnim,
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
              defaultStyle,
              props.disabledStyle,
              (props.background && {backgroundColor: props.background}) || undefined,
              {width: appSize(props.width), borderRadius},
              disabledStyle,
            ]}>
            {children}
          </RippleTouchable>
        </Animated.View>
      </LinearGradient>
    </Animated.View>
  )
}

export default AppGradientButton

const styles = StyleSheet.create({
  animated: {
    alignItems: 'center',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  block: {
    width: '100%',
  },
  btnText: {color: light.white, fontSize: sizes.buttonText},
  btnTextDisabled: {color: light.buttonDisabledText},
  button: {
    alignItems: 'center',
    alignSelf: 'center',
    height: sizes.buttonHeight,
    justifyContent: 'center',
  },
  container: {
    overflow: 'hidden',
  },
  normal: {
    width: 237,
  },
})
