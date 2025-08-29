import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Circle, G, Path, Defs, ClipPath, Rect} from 'react-native-svg'
const IconNotiLoan = (props: SvgProps) => (
  <Svg viewBox="0 0 32 32" fill="none" {...props} {...getSvgSize(32, 32, props.width)}>
    <Circle cx={16} cy={16} r={16} fill="#BFFFD1" opacity={props.opacity || 1} />
    <G clipPath="url(#clip0_1066_5157)">
      <Path
        opacity={props.opacity || 1}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M25.9964 12.3751H21.7618C19.7911 12.3786 18.1947 13.9351 18.1911 15.8566C18.1884 17.7823 19.7867 19.3458 21.7618 19.3484H26V19.6543C26 23.0136 23.9636 25 20.5173 25H11.4836C8.03644 25 6 23.0136 6 19.6543V12.3379C6 8.97862 8.03644 7 11.4836 7H20.5138C23.96 7 25.9964 8.97862 25.9964 12.3379V12.3751ZM10.7396 12.3673H16.3796H16.3831H16.3902C16.8124 12.3656 17.1538 12.0302 17.152 11.6177C17.1502 11.206 16.8053 10.8732 16.3831 10.8749H10.7396C10.32 10.8766 9.97956 11.2086 9.97778 11.6185C9.976 12.0302 10.3173 12.3656 10.7396 12.3673Z"
        fill={props.fill || '#29BA5B'}
      />
      <Path
        opacity={props.opacity || 0.4}
        d="M20.0374 16.2966C20.2465 17.2478 21.0805 17.917 22.0326 17.8996H25.2825C25.6787 17.8996 26 17.5715 26 17.166V14.6344C25.9991 14.2297 25.6787 13.9008 25.2825 13.8999H21.9561C20.8731 13.9034 19.9983 14.8024 20 15.9102C20 16.0398 20.0128 16.1695 20.0374 16.2966Z"
        fill={props.fill || '#29BA5B'}
      />
      <Circle cx={22} opacity={props.opacity || 1} cy={15.8999} r={1} fill={props.fill || '#29BA5B'} />
    </G>
    <Defs>
      <ClipPath id="clip0_1066_5157">
        <Rect width={24} height={24} opacity={props.opacity || 1} fill="white" transform="translate(4 4)" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconNotiLoan
