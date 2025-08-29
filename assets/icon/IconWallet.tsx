import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconWallet = (props: SvgProps) => (
  <Svg viewBox="0 0 75 75" fill="none" {...props} {...getSvgSize(75, 75, props.width)}>
    <Path
      d="M47.5 37.5V42.5C47.5 45.5 45.5 47.5 42.5 47.5H32.5C29.5 47.5 27.5 45.5 27.5 42.5V37.5C27.5 34.78 29.14 32.88 31.69 32.56C31.95 32.52 32.22 32.5 32.5 32.5H42.5C42.76 32.5 43.01 32.51 43.25 32.55C45.83 32.85 47.5 34.76 47.5 37.5Z"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M43.2514 32.55C43.0114 32.51 42.7614 32.5 42.5014 32.5H32.5014C32.2214 32.5 31.9514 32.52 31.6914 32.56C31.8314 32.28 32.0314 32.02 32.2714 31.78L35.5214 28.52C36.8914 27.16 39.1114 27.16 40.4814 28.52L42.2314 30.29C42.8714 30.92 43.2114 31.72 43.2514 32.55Z"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M47.5 38H44.5C43.4 38 42.5 38.9 42.5 40C42.5 41.1 43.4 42 44.5 42H47.5"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconWallet
