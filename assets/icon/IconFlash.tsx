import * as React from 'react'
import Svg, {SvgProps, Path, Rect} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconFlash = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 36 36" fill="none" {...getSvgSize(36, 36, props.width)}>
    <Rect width={36} height={36} rx={8} fill="#DCEEFF" />
    <Path
      d="M23.6837 9.60303C24.2047 8.94403 23.7137 8.00003 22.8477 8.00003H16.1317C15.9498 7.9987 15.7707 8.04418 15.6115 8.1321C15.4523 8.22001 15.3184 8.34741 15.2227 8.50203L10.1407 16.958C9.73969 17.624 10.2437 18.455 11.0487 18.455H14.4777L11.2477 26.52C10.7807 27.54 12.0427 28.473 12.8907 27.735L25.9997 15.331H19.1507L23.6837 9.60303Z"
      fill="#386BF6"
      stroke="#386BF6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconFlash
