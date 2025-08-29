import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle} from 'react-native-svg'
const IconDotActive = (props: SvgProps) => (
  <Svg viewBox="0 0 10 10" fill="none" {...props} {...getSvgSize(10, 10, props.width)}>
    <Circle cx={5} cy={5} r={4.5} stroke="#7C9AEA" />
    <Circle cx={5} cy={5} r={3} fill="#386BF6" />
  </Svg>
)
export default IconDotActive
