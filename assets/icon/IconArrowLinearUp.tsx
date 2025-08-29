import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconArrowLinearUp = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 20 20" fill="none" {...getSvgSize(20, 20, props.width)}>
    <Path
      d="M16.6004 12.5752L11.1671 7.14186C10.5254 6.50019 9.47539 6.50019 8.83372 7.14186L3.40039 12.5752"
      stroke="#122457"
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconArrowLinearUp
