import * as React from 'react'
import Svg, {SvgProps, Path, Circle} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconPointUp = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 42 43" fill="none" {...getSvgSize(42, 43, props.width)}>
    <Circle cx={21} cy={21.5} r={21} fill="#DDFFF1" />
    <Path
      d="M21 13.5L15 19.5M21 13.5L27 19.5M21 13.5V24M21 29.5V27"
      stroke="#3FC58D"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconPointUp
