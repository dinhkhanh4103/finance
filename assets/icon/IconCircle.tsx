import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle} from 'react-native-svg'
const IconCircle = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" fill="none" {...props} {...getSvgSize(16, 16, props.width)}>
    <Circle cx={8} cy={8} r={7.25} stroke="#C6C6C6" strokeWidth={1.5} />
  </Svg>
)
export default IconCircle
