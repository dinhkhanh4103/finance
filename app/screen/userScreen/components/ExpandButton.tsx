import React from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'

import IconArrowDown from 'assets/icon/IconArrowDown'

import {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

type ButtonProps = {
  label?: string
  placeholder?: string
  value?: string
  onPress?: () => void
  isFocus?: boolean
  disabled?: boolean
}

const ExpandButton = ({
  label,
  value,
  placeholder,
  onPress,
  isFocus = false,
  disabled = false,
}: ButtonProps) => (
  <AppBlock mb={8}>
    {label && (
      <AppText size={16} mb={8} color={light.primary_4}>
        {label}
      </AppText>
    )}
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <AppBlock row center style={[styles.button, isFocus ? styles.focusedButton : {}]} space={'between'}>
        <AppBlock>
          {value ? (
            <AppText color={light.primary_4}>{value}</AppText>
          ) : (
            <AppText color={light.black_04}>{placeholder}</AppText>
          )}
        </AppBlock>
        <IconArrowDown fill={isFocus ? light.primary_3 : ''} />
      </AppBlock>
    </TouchableOpacity>
  </AppBlock>
)

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: light.black_06,
    borderRadius: appSize(12),
    paddingVertical: appSize(13),
    paddingHorizontal: appSize(12),
  },
  focusedButton: {
    borderColor: light.primary_3,
  },
})

export default ExpandButton
