import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle} from 'react-native-svg'
const Icon3Dot = (props: SvgProps) => (
  <Svg viewBox="0 0 15 10" fill="none" {...props} {...getSvgSize(15, 15, props.width)}>
    <Circle cx={1.5} cy={5} r={1.5} fill="#1D1D1D" />
    <Circle cx={7.5} cy={5} r={1.5} fill="#1D1D1D" />
    <Circle cx={13.5} cy={5} r={1.5} fill="#1D1D1D" />
  </Svg>
)
export default Icon3Dot
