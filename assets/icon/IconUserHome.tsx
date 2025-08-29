import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconUserHome = (props: SvgProps) => (
  <Svg viewBox="0 0 75 75" fill="none" {...props} {...getSvgSize(75, 75, props.width)}>
    <Path
      d="M37.5 37.5C40.2614 37.5 42.5 35.2614 42.5 32.5C42.5 29.7386 40.2614 27.5 37.5 27.5C34.7386 27.5 32.5 29.7386 32.5 32.5C32.5 35.2614 34.7386 37.5 37.5 37.5Z"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M46.09 47.5C46.09 43.63 42.24 40.5 37.5 40.5C32.76 40.5 28.91 43.63 28.91 47.5"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconUserHome
