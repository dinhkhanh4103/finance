import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'

const IconArrowRight = (props: SvgProps) => (
  <Svg viewBox="0 0 7 13" fill="none" {...props} {...getSvgSize(7, 13, props.width)}>
    <Path
      d="M1 1.5L6 6.5L1 11.5"
      stroke="#1C1C1C"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default IconArrowRight
