import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle} from 'react-native-svg'
const IconDot = (props: SvgProps) => (
  <Svg viewBox="0 0 6 6" fill="none" {...props} {...getSvgSize(6, 6, props.width)}>
    <Circle cx={3} cy={3} r={3} fill="#C6C6C6" />
  </Svg>
)
export default IconDot
