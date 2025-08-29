import * as React from 'react'
import Svg, {SvgProps, Path, Rect, G, Defs, ClipPath} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconTipsPoint = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 48 48" fill="none" {...getSvgSize(48, 48, props.width)}>
    <G clipPath="url(#clip0_171_2813)">
      <Path
        d="M33.75 10H12.375C11.0633 10 10 11.0633 10 12.375V34.5417C10 35.8534 11.0633 36.9167 12.375 36.9167H36.125C37.4367 36.9167 38.5 35.8534 38.5 34.5417V23.4583V17.9167"
        stroke="#284BAC"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M41.8611 18.9004L38.5023 15.5417L35.1436 18.9004"
        stroke="#284BAC"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M24.25 17.125V30.5833"
        stroke="#FFB321"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M30.585 22.6665V30.5832"
        stroke="#FFB321"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M17.917 22.6665V30.5832"
        stroke="#FFB321"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Rect x={0.833008} y={0.5} width={47} height={47} rx={7.5} stroke="#DCDCDC" />
    <Defs>
      <ClipPath id="clip0_171_2813">
        <Rect width={38} height={38} fill="white" transform="translate(5.33301 5)" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconTipsPoint
