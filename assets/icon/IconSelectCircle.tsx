import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle} from 'react-native-svg'
const IconSelectCircle = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" fill="none" {...props} {...getSvgSize(16, 16, props.width)}>
    <Circle cx={8} cy={8} r={7.25} stroke="#284BAC" strokeWidth={1.5} />
    <Circle cx={8} cy={8} r={5} fill="#284BAC" />
  </Svg>
)
export default IconSelectCircle
