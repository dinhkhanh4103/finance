import React from 'react'
import Slider, {SliderProps} from '@react-native-community/slider'
import light from '@smileTech/theme/light'
import Images from 'assets/image/Images'
import AppConstant from '@smileTech/config/AppConstant'

const AppSlider = (props: SliderProps) => (
  <Slider
    minimumTrackTintColor={light.primary_1}
    maximumTrackTintColor={light.black_06}
    thumbImage={AppConstant.IS_IOS ? Images.IconSlider : Images.IconSliderBig}
    {...props}
  />
)

export default AppSlider
