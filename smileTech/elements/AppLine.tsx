import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {appSize} from '@smileTech/config/AppConstant'
type Props = {
  style?: StyleProp<ViewStyle>
  width?: number
}
const AppLine = ({style, width}: Props) => <AppBlock style={[styles.line, style]} width={width ?? 351} />

export default AppLine

const styles = StyleSheet.create({
  line: {
    height: appSize(1),
    backgroundColor: '#C8C8C8',
    marginVertical: appSize(8),
  },
})
