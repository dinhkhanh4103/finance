import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle, Path} from 'react-native-svg'
const IconNotiPay = (props: SvgProps) => (
  <Svg viewBox="0 0 32 32" fill="none" {...props} {...getSvgSize(32, 32, props.width)}>
    <Circle cx={16} cy={16} r={16} fill="#B9D0FE" opacity={props.opacity || 1} />
    <Path
      opacity={props.opacity || 1}
      d="M14 8L8 14H18.5M24 14H21.5"
      stroke="#386BF6"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      opacity={props.opacity || 1}
      d="M18 24L24 18H13.5M8 18H10.5"
      stroke="#284BAC"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconNotiPay
