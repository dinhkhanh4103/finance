import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Rect, Path} from 'react-native-svg'
const IconRemove = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" fill="none" {...props} {...getSvgSize(16, 16, props.width)}>
    <Rect x={0.5} y={0.5} width={15} height={15} rx={7.5} fill="white" />
    <Path
      d="M10 6L6 10M6 6L10 10"
      stroke="#DE4B4B"
      strokeWidth={1.33333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Rect x={0.5} y={0.5} width={15} height={15} rx={7.5} stroke="#DE4B4B" />
  </Svg>
)
export default IconRemove
