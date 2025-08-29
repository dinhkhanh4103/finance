import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconLocation2 = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 32 32" fill="none" {...getSvgSize(32, 32, props.width)}>
    <Path
      d="M5.33301 13.5238C5.33301 7.52784 10.109 2.6665 15.9997 2.6665C21.8903 2.6665 26.6663 7.52784 26.6663 13.5238C26.6663 19.4732 23.2623 26.4172 17.9503 28.8985C17.3398 29.1844 16.6739 29.3326 15.9997 29.3326C15.3255 29.3326 14.6596 29.1844 14.049 28.8985C8.73701 26.4158 5.33301 19.4732 5.33301 13.5252V13.5238Z"
      fill="#284BAC"
      stroke="#284BAC"
      strokeWidth={1.5}
    />
    <Path
      d="M16 17.333C18.2091 17.333 20 15.5421 20 13.333C20 11.1239 18.2091 9.33301 16 9.33301C13.7909 9.33301 12 11.1239 12 13.333C12 15.5421 13.7909 17.333 16 17.333Z"
      fill="white"
      stroke="white"
      strokeWidth={1.5}
    />
  </Svg>
)
export default IconLocation2
