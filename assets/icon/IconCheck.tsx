import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, G, Path, Defs, ClipPath, Rect} from 'react-native-svg'
const IconCheck = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" fill="none" {...props} {...getSvgSize(16, 16, props.width)}>
    <G clipPath="url(#clip0_49_28653)">
      <Path
        d="M7.99992 14.6667C8.87557 14.6678 9.74281 14.4959 10.5518 14.1608C11.3608 13.8257 12.0956 13.334 12.7139 12.714C13.3339 12.0957 13.8256 11.3609 14.1607 10.5519C14.4958 9.74293 14.6677 8.87569 14.6666 8.00005C14.6677 7.1244 14.4958 6.25717 14.1607 5.44819C13.8256 4.6392 13.3339 3.90441 12.7139 3.28605C12.0956 2.66606 11.3608 2.17438 10.5518 1.83927C9.74281 1.50417 8.87557 1.33225 7.99992 1.33338C7.12428 1.33226 6.25705 1.5042 5.44807 1.8393C4.63908 2.1744 3.90429 2.66607 3.28592 3.28605C2.66595 3.90441 2.17428 4.6392 1.83918 5.44819C1.50407 6.25717 1.33214 7.1244 1.33326 8.00005C1.33212 8.87569 1.50405 9.74293 1.83915 10.5519C2.17426 11.3609 2.66593 12.0957 3.28592 12.714C3.90429 13.334 4.63908 13.8257 5.44807 14.1608C6.25705 14.4959 7.12428 14.6678 7.99992 14.6667Z"
        stroke={props.stroke || '#3FC58D'}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Path
        d="M5.33325 8L7.33325 10L11.3333 6"
        stroke={props.stroke || '#3FC58D'}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_49_28653">
        <Rect width={16} height={16} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconCheck
