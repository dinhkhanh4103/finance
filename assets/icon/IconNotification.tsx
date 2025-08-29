import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconNotification = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.99398 13V9C5.99398 5.686 8.68298 3 12 3C15.317 3 18.006 5.686 18.006 9V13C18.006 13.986 18.454 14.919 19.223 15.537L19.532 15.785C20.449 16.521 19.928 18 18.752 18H5.24798C4.07198 18 3.55098 16.521 4.46798 15.785L4.77698 15.537C5.54698 14.919 5.99398 13.986 5.99398 13Z"
      stroke="#2C2C2C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M10.5 21H13.5" stroke="#2C2C2C" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
export default IconNotification
