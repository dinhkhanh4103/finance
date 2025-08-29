import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconInput = (props: SvgProps) => (
  <Svg viewBox="0 0 8 9" fill="none" {...props} {...getSvgSize(12, 13, props.width)}>
    <Path d="M7.07125 0.930456L0 8.00098L1.41423 8.00145L7.07108 2.34459L7.07125 0.930456Z" fill="#8C8C8C" />
    <Path d="M7.36387 4.0516L3.12123 8.29424H4.53544L7.36387 5.46581V4.0516Z" fill="#8C8C8C" />
  </Svg>
)
export default IconInput
