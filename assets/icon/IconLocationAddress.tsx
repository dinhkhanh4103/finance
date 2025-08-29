import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconLocationAddress = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 24 24" fill="none" {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M12.5 7.04085C11.8728 6.935 11.2281 7.03128 10.6592 7.31578C10.0902 7.60027 9.62639 8.05826 9.33474 8.62359C9.04309 9.18891 8.93869 9.83231 9.03662 10.4609C9.13454 11.0894 9.42973 11.6705 9.87954 12.1203C10.3293 12.5702 10.9105 12.8653 11.539 12.9633C12.1676 13.0612 12.811 12.9568 13.3763 12.6651C13.9416 12.3735 14.3996 11.9097 14.6841 11.3407C14.9686 10.7718 15.0649 10.1271 14.959 9.49985"
      stroke="black"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M5 15.216C4.353 13.562 4 11.801 4 10.143C4 5.646 7.582 2 12 2C16.418 2 20 5.646 20 10.143C20 19 12 21.9996 12 21.9996C12 21.9996 8.138 20.144 7.194 19"
      stroke="black"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
)
export default IconLocationAddress
