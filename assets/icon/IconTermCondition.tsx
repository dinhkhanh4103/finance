import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconTermCondition = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 24 24" fill="none" {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M3 10.417C3 7.219 3 5.62 3.378 5.082C3.755 4.545 5.258 4.03 8.265 3.001L8.838 2.805C10.405 2.268 11.188 2 12 2C12.811 2 13.595 2.268 15.162 2.805L15.735 3.001C18.742 4.03 20.245 4.545 20.622 5.082C21 5.62 21 7.22 21 10.417V11.991C21 17.629 16.761 20.366 14.101 21.527C13.38 21.842 13.02 22 12 22C10.98 22 10.62 21.842 9.899 21.527C7.239 20.365 3 17.63 3 11.991V10.417Z"
      stroke="#1C1C1C"
      strokeWidth={1.5}
    />
    <Path
      d="M12 11C13.1046 11 14 10.1046 14 9C14 7.89543 13.1046 7 12 7C10.8954 7 10 7.89543 10 9C10 10.1046 10.8954 11 12 11Z"
      stroke="#1C1C1C"
      strokeWidth={1.5}
    />
    <Path
      d="M16 15C16 16.105 16 17 12 17C8 17 8 16.105 8 15C8 13.895 9.79 13 12 13C14.21 13 16 13.895 16 15Z"
      stroke="#1C1C1C"
      strokeWidth={1.5}
    />
  </Svg>
)
export default IconTermCondition
