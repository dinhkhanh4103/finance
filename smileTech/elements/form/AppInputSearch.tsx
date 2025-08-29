import {StyleProp, StyleSheet, TextInput, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native'
import React, {Dispatch, SetStateAction} from 'react'
import IconSearch from '../../../assets/icon/IconSearch'
import AppConstant, {appSize} from '../../config/AppConstant'
import {UIActivityIndicator} from 'react-native-indicators'
import Colors from 'assets/colors/Colors'
import AppBlock from '../AppBlock'
import {useTranslation} from 'react-i18next'
import light from '@smileTech/theme/light'
type Props = {
  onChangeText?: (v: string) => void
  onPressIn?: () => void
  placeholder?: string
  containerStyle?: StyleProp<ViewStyle>
  inputStyle?: StyleProp<TextStyle>
  value?: string | null
  stroke?: string | '#2C2C2C'
  editable?: boolean
  isLoading?: boolean
  right?: boolean
  width?: number
  onSubmitEditing?: () => void
}
export default function AppInputSearch({
  onChangeText,
  placeholder,
  onPressIn,
  containerStyle,
  inputStyle,
  value,
  editable,
  isLoading,
  width,
  right,
  stroke,
  onSubmitEditing,
}: Props) {
  const onFocusDefault = () => {}
  const {t} = useTranslation()
  if (right) {
    return (
      <AppBlock
        style={[styles.containerStyle, containerStyle, (width && {width: appSize(width)}) || undefined]}>
        <TextInput
          value={value}
          onPressIn={onPressIn ?? onFocusDefault}
          placeholder={placeholder ?? t('search')}
          placeholderTextColor="#949494"
          style={[styles.TextInput, inputStyle, (width && {width: appSize(width * 0.9)}) || undefined]}
          onChangeText={onChangeText}
          editable={editable}
          onSubmitEditing={onSubmitEditing ?? undefined}
        />

        {isLoading ? (
          <AppBlock width={16} height={16} ml={8}>
            <UIActivityIndicator size={16} color={Colors.primary} />
          </AppBlock>
        ) : (
          <TouchableOpacity onPress={onSubmitEditing ?? undefined}>
            <IconSearch stroke={stroke} />
          </TouchableOpacity>
        )}
      </AppBlock>
    )
  }
  return (
    <AppBlock
      style={[styles.containerStyle, containerStyle, (width && {width: appSize(width)}) || undefined]}>
      {isLoading ? (
        <AppBlock width={16} height={16} ml={8}>
          <UIActivityIndicator size={16} color={Colors.primary} />
        </AppBlock>
      ) : (
        <IconSearch stroke={stroke} />
      )}
      <TextInput
        value={value}
        onPressIn={onPressIn ?? onFocusDefault}
        placeholder={placeholder ?? t('search')}
        placeholderTextColor="#949494"
        style={[styles.TextInput, inputStyle, (width && {width: appSize(width * 0.9)}) || undefined]}
        onChangeText={onChangeText}
        editable={editable}
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  containerStyle: {
    height: appSize(48),
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    borderRadius: appSize(32),
    paddingVertical: appSize(12),
    paddingHorizontal: appSize(16),
    backgroundColor: light.bgcSearchInput,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 2,
    elevation: 2,
    shadowColor: '#B9D0EF',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },

  TextInput: {
    paddingLeft: 10,
    fontWeight: '500',
    fontSize: 12,
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL) * 0.9,
    height: appSize(40),
    flex: 1,
    paddingVertical: 0,
    color: light.black_00,
  },
})
