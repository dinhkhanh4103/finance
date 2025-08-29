import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconUserBold = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <Path
      fill={props.stroke ?? '#fff'}
      d="M14.428 12.374a5 5 0 1 0-4.849 0 8.009 8.009 0 0 0-5.514 6.628c-.068.548.386.998.939.998h14c.552 0 1.006-.45.938-.998a8.009 8.009 0 0 0-5.514-6.628Z"
    />
  </Svg>
)
export default IconUserBold
