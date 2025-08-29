import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconSendChat = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M9.51124 4.22867L18.0712 8.50867C21.9112 10.4287 21.9112 13.5687 18.0712 15.4887L9.51124 19.7687C3.75124 22.6487 1.40124 20.2887 4.28124 14.5387L5.15124 12.8087C5.37124 12.3687 5.37124 11.6387 5.15124 11.1987L4.28124 9.45867C1.40124 3.70867 3.76124 1.34867 9.51124 4.22867Z"
      fill="#1A3D6D"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path d="M5.44141 12H10.8414" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
)
export default IconSendChat
