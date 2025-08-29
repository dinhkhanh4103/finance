import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconGPS = (props: SvgProps) => (
  <Svg viewBox="0 0 24 25" fill="none" {...props} {...getSvgSize(24, 25, props.width)}>
    <Path
      d="M5.875 13.073C5.308 11.75 5 10.34 5 9.015C5 5.417 8.134 2.5 12 2.5C15.866 2.5 19 5.417 19 9.015C19 12.585 16.766 16.75 13.28 18.24C12.8751 18.4118 12.4398 18.5003 12 18.5003C11.5602 18.5003 11.1249 18.4118 10.72 18.24C9.607 17.764 8.621 17.015 7.795 16.1"
      stroke={props.stroke || '#386BF6'}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M14 9.5C14 10.0304 13.7893 10.5391 13.4142 10.9142C13.0391 11.2893 12.5304 11.5 12 11.5C11.4696 11.5 10.9609 11.2893 10.5858 10.9142C10.2107 10.5391 10 10.0304 10 9.5C10 8.96957 10.2107 8.46086 10.5858 8.08579C10.9609 7.71071 11.4696 7.5 12 7.5C12.5304 7.5 13.0391 7.71071 13.4142 8.08579C13.7893 8.46086 14 8.96957 14 9.5Z"
      stroke={props.stroke || '#386BF6'}
      strokeWidth={1.5}
    />
    <Path
      d="M20.96 16C21.626 16.602 22 17.282 22 18C22 18.925 21.38 19.785 20.316 20.5M3.04 16C2.374 16.602 2 17.282 2 18C2 20.485 6.477 22.5 12 22.5C13.653 22.5 15.212 22.32 16.586 22"
      stroke={props.stroke || '#386BF6'}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
)
export default IconGPS
