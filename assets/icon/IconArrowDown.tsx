import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconArrowDown = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 24 24" fill="none" {...getSvgSize(24, 24, props.width)}>
    <Path d="M18 9.5L12 15.5L6 9.5H18Z" fill={props.fill || '#8C8C8C'} />
  </Svg>
)
export default IconArrowDown
