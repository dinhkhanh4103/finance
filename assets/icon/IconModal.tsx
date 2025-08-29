import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconModal = (props: SvgProps) => (
  <Svg viewBox="0 0 60 4" fill="none" {...props} {...getSvgSize(60, 4, props.width)}>
    <Path d="M2 2H58" stroke="#DCDCDC" strokeWidth={4} strokeLinecap="round" />
  </Svg>
)
export default IconModal
