import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconUser = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M12 10C14.2091 10 16 8.20914 16 6C16 3.79086 14.2091 2 12 2C9.79086 2 8 3.79086 8 6C8 8.20914 9.79086 10 12 10Z"
      stroke={props.stroke || '#8C8C8C'}
      strokeWidth={1.5}
    />
    <Path
      d="M19.997 18C20 17.836 20 17.669 20 17.5C20 15.015 16.418 13 12 13C7.582 13 4 15.015 4 17.5C4 19.985 4 22 12 22C14.231 22 15.84 21.843 17 21.563"
      stroke={props.stroke || '#8C8C8C'}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
)
export default IconUser
