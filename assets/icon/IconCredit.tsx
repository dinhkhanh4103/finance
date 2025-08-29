import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconCredit = (props: SvgProps) => (
  <Svg viewBox="0 0 75 75" fill="none" {...props} {...getSvgSize(75, 75, props.width)}>
    <Path
      d="M43.82 37.5C46.42 37.5 47.5 36.5 46.54 33.22C45.89 31.01 43.99 29.11 41.78 28.46C38.5 27.5 37.5 28.58 37.5 31.18V34.06C37.5 36.5 38.5 37.5 40.5 37.5H43.82Z"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M45.5001 40.2C44.5701 44.83 40.1301 48.19 35.0801 47.37C31.2901 46.76 28.2401 43.71 27.6201 39.92C26.8101 34.89 30.1501 30.45 34.7601 29.51"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconCredit
