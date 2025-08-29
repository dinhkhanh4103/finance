import React, {Dispatch, SetStateAction, useState} from 'react'
import {StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useTranslation} from 'react-i18next'

import AppSlider from 'app/component/slider/AppSlider'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type Props = {
  isVisible: boolean
  onClose: () => void
  value: number
  setValue: Dispatch<SetStateAction<number>>
}
const MIN_RANGE = 0
const MAX_RANGE = 1000
const ModalSelectRange = ({isVisible, onClose, value, setValue}: Props) => {
  const {t} = useTranslation()
  const [valuePrev, setValuePrev] = useState(value)
  const onValueChange = (v: number) => {
    setValuePrev(v)
  }
  const onSubmit = () => {
    setValue(valuePrev)
    onClose()
  }
  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      <AppBlock background={'white'} radius={24} width={428} padding={16}>
        <AppBlock>
          <AppText size={16} weight={'600'}>
            {t(LanguageType.Range as never)}
          </AppText>

          <AppBlock center mt={12}>
            <AppText color={light.primary_3} size={16}>{`${valuePrev} km`}</AppText>
          </AppBlock>
          <AppSlider
            value={valuePrev}
            style={styles.slider}
            minimumValue={MIN_RANGE}
            maximumValue={MAX_RANGE}
            step={1}
            onValueChange={onValueChange}
          />

          <AppBlock row space={'between'} mb={10}>
            <AppText color={light.black_04} size={10}>
              {'1km'}
            </AppText>
            <AppText color={light.black_04} size={10}>
              {'1000 km'}
            </AppText>
          </AppBlock>
        </AppBlock>

        <TouchableOpacity onPress={onSubmit}>
          <AppBlock center pv={12} background={light.primary_1} radius={12}>
            <AppText color={light.white_10} size={16} weight={'600'}>
              {t(LanguageType.confirm as never)}
            </AppText>
          </AppBlock>
        </TouchableOpacity>
      </AppBlock>
    </ReactNativeModal>
  )
}

export default ModalSelectRange

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    alignItems: 'center',
  },
  slider: {
    width: AppConstant.WIDTH - appSize(16) * 2,
    height: 40,
  },
})
