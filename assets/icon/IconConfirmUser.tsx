import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path, Rect, Defs, ClipPath, G} from 'react-native-svg'
const IconConfirmUser = (props: SvgProps) => (
  <Svg viewBox="0 0 26 26" fill="none" {...props} {...getSvgSize(26, 26, props.width)}>
    <Path
      d="M19 25H22C23.6569 25 25 23.6569 25 22V19M7 25H4C2.34315 25 1 23.6569 1 22V19M7 1H4C2.34315 1 1 2.34315 1 4V7M19 1H22C23.6569 1 25 2.34315 25 4V7"
      stroke="#FFB321"
      strokeLinecap="round"
    />
    <G clipPath="url(#clip0_196_2446)">
      <Rect x={4} y={4} width={18} height={18} rx={2.25} fill="#F4F4F4" />
      <Path
        d="M4.375 22H21.5361C21.1303 16.956 21.0143 18.3185 15.2167 15.3907V14.2311C15.6805 13.9122 16.1443 13.1585 16.3182 11.97C16.3955 11.9507 16.5501 11.8367 16.5501 11.5352C16.898 10.6945 17.2748 9.47703 16.6081 9.70893C17.1589 6.34636 16.2023 5.76659 14.2021 5.0418C12.9846 4.60062 10.8684 4.59546 10.8684 5.47671C8.63629 6.08548 9.01314 8.34077 9.361 9.82498C8.92618 9.56408 8.70007 10.1323 9.30303 11.4773C9.29336 11.6125 9.32622 11.9004 9.53493 11.97C9.67988 12.6948 10.0219 14.0109 10.6945 14.4051V15.3907C5.73744 18.1157 4.60689 16.2894 4.375 22Z"
        fill="#284BAC"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_196_2446">
        <Rect x={4} y={4} width={18} height={18} rx={2.25} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconConfirmUser
