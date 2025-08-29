import React, {ReactNode} from 'react'
import {StyleSheet, ViewStyle} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {appSize} from '../config/AppConstant'
import light from '../theme/light'
import AppBlock from './AppBlock'

type Props = {
  children: ReactNode
  style?: ViewStyle
  shadow?: boolean
  height?: number
}
export default function AppFooter(props: Props) {
  const insets = useSafeAreaInsets()

  const {height = 0} = props

  return (
    <>
      <AppBlock
        style={{
          height: insets.bottom + height,
        }}
      />
      <AppBlock
        shadow={props.shadow}
        style={[
          styles.container,
          props.style,
          {
            paddingBottom: insets.bottom,
          },
        ]}>
        {props.children}
      </AppBlock>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: light.transparent,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    left: 0,
    paddingTop: appSize(20),
    position: 'absolute',
    right: 0,
  },
})
