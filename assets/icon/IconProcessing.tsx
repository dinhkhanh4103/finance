import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle, Path} from 'react-native-svg'
const IconProcessing = (props: SvgProps) => (
  <Svg viewBox="0 0 192 24" fill="none" {...props} {...getSvgSize(194, 24, props.width)}>
    <Circle cx={12} cy={12} r={12} fill="#386BF6" />
    <Path
      d="M32 12H76"
      stroke={props.id === '2' || props.id === '3' ? '#386BF6' : '#C6C6C6'}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <Circle cx={96} cy={12} r={12} fill={props.id === '2' || props.id === '3' ? '#386BF6' : '#C6C6C6'} />
    <Path
      d="M116 12H160"
      stroke={props.id === '3' ? '#386BF6' : '#C6C6C6'}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <Circle cx={180} cy={12} r={12} fill={props.id === '3' ? '#386BF6' : '#C6C6C6'} />
  </Svg>
)
export default IconProcessing
