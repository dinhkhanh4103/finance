import * as React from 'react'
import Svg, {SvgProps, Path, Rect, G, Defs, ClipPath} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconFlagVN = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 31 20" fill="none" {...getSvgSize(31, 20, props.width)}>
    <G clipPath="url(#clip0_80_1658)">
      <Path d="M35.5 -5H-4.5V25H35.5V-5Z" fill="#DA251D" />
      <Path d="M15.5 4L13.6459 9.70634L17.4501 10.9424" fill="#FFFF00" />
      <Path d="M15.5 4L17.3541 9.70634L13.5499 10.9424" fill="#FFFF00" />
      <Path d="M21.2065 8.14648H15.2065V12.1465" fill="#FFFF00" />
      <Path d="M21.2065 8.14648L16.3524 11.6732L14.0013 8.43713" fill="#FFFF00" />
      <Path d="M19.0269 14.8545L17.1728 9.14815L13.3685 10.3842" fill="#FFFF00" />
      <Path d="M19.0269 14.8545L14.1728 11.3278L16.5239 8.09171" fill="#FFFF00" />
      <Path d="M9.79346 8.14648H15.7935V12.1465" fill="#FFFF00" />
      <Path d="M9.79346 8.14648L14.6476 11.6732L16.9987 8.43713" fill="#FFFF00" />
      <Path d="M11.9731 14.8545L13.8272 9.14815L17.6315 10.3842" fill="#FFFF00" />
      <Path d="M11.9731 14.8545L16.8272 11.3278L14.4761 8.09171" fill="#FFFF00" />
    </G>
    <Defs>
      <ClipPath id="clip0_80_1658">
        <Rect x={0.5} width={30} height={20} rx={1} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconFlagVN
