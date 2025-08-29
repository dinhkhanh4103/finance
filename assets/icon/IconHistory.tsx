import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconHistory = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 24 24" fill="none" {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M2 12C2 17.523 6.477 22 12 22C13.821 22 15.53 21.513 17 20.662M12 2C17.523 2 22 6.477 22 12C22 13.821 21.513 15.53 20.662 17"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path d="M12 9V13H16" stroke="#1C1C1C" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <Path
      d="M17 20.662C15.4805 21.5411 13.7555 22.0027 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 13.821 21.513 15.53 20.662 17"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeDasharray="3 3"
    />
  </Svg>
)
export default IconHistory
