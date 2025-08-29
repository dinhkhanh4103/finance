import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconEdit = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 24 24" fill="none" {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M11.0833 2.83301H9.24992C4.66659 2.83301 2.83325 4.66634 2.83325 9.24967V14.7497C2.83325 19.333 4.66659 21.1663 9.24992 21.1663H14.7499C19.3333 21.1663 21.1666 19.333 21.1666 14.7497V12.9163"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.7032 3.76783L8.47989 10.9912C8.20489 11.2662 7.92989 11.807 7.87489 12.2012L7.48072 14.9603C7.33406 15.9595 8.03989 16.6562 9.03906 16.5187L11.7982 16.1245C12.1832 16.0695 12.7241 15.7945 13.0082 15.5195L20.2316 8.29617C21.4782 7.0495 22.0649 5.60117 20.2316 3.76783C18.3982 1.9345 16.9499 2.52117 15.7032 3.76783Z"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14.6675 4.80371C15.2816 6.99454 16.9958 8.70871 19.1958 9.33204"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconEdit
