import {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import React, {useRef} from 'react'
import {
  Keyboard,
  NativeSyntheticEvent,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputKeyPressEventData,
  View,
  ViewStyle,
} from 'react-native'

type OTPInputProps = {
  length: number
  value: Array<string>
  disabled: boolean
  onChange(value: Array<string>): void
  inputStyle?: StyleProp<ViewStyle>
  container?: StyleProp<ViewStyle>
}

export const AppOTP: React.FunctionComponent<OTPInputProps> = ({
  length,
  disabled,
  value,
  onChange,
  inputStyle,
  container,
}) => {
  const inputRefs = useRef<Array<TextInput>>([])

  const onChangeValue = (text: string, index: number) => {
    const newValue = value.map((item, valueIndex) => {
      if (valueIndex === index) {
        return text
      }

      return item
    })

    onChange(newValue)
  }

  const handleChange = (text: string, index: number) => {
    onChangeValue(text, index)

    if (index === length - 1) {
      Keyboard.dismiss()
    }
    if (text.length !== 0) {
      return inputRefs?.current[index + 1]?.focus()
    }

    return inputRefs?.current[index - 1]?.focus()
  }

  const handleBackspace = (event: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    const {nativeEvent} = event

    if (nativeEvent.key === 'Backspace') {
      handleChange('', index)
    }
  }

  return (
    <View style={[styles.container, container]}>
      {[...new Array(length)].map((item, index) => (
        <TextInput
          ref={ref => {
            if (ref && !inputRefs.current.includes(ref)) {
              inputRefs.current = [...inputRefs.current, ref]
            }
          }}
          key={index}
          maxLength={1}
          contextMenuHidden
          selectTextOnFocus
          editable={!disabled}
          style={[styles.input, inputStyle]}
          keyboardType="decimal-pad"
          testID={`OTPInput-${index}`}
          onChangeText={text => handleChange(text, index)}
          onKeyPress={event => handleBackspace(event, index)}
        />
      ))}
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    width: appSize(348),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    width: appSize(48),
    height: appSize(48),
    backgroundColor: light.white,
    borderRadius: appSize(8),
    borderWidth: 1,
    borderColor: light.borderInput,
    fontSize: appSize(25),
    fontWeight: '600',
    color: '#003A70',
    paddingVertical: appSize(5),
    textAlign: 'center',
    marginHorizontal: appSize(6),
  },
})
