import * as React from 'react'
import Svg, {SvgProps, Path, Rect} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconVerified = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 36 36" fill="none" {...getSvgSize(36, 36, props.width)}>
    <Rect width={36} height={36} rx={8} fill="#DDFFF1" />
    <Path d="M15 24L25 14L23 12L15 24Z" fill="#3FC58D" />
    <Path
      d="M15 24L11 20L12 19L15 24ZM15 24L25 14L23 12L15 24Z"
      stroke="#3FC58D"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconVerified
