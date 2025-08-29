import * as React from 'react'
import Svg, {SvgProps, Path, Circle} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconPointDown = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 42 43" fill="none" {...getSvgSize(42, 43, props.width)}>
    <Circle cx={21} cy={21.5} r={21} fill="#FFDDDD" />
    <Path
      d="M21 29.5L15 23.5M21 29.5L27 23.5M21 29.5V19M21 13.5V16"
      stroke="#DE4B4B"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconPointDown
