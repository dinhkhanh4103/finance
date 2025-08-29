import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Rect, Path} from 'react-native-svg'
const IconNoSelect = (props: SvgProps) => (
  <Svg viewBox="0 0 12 13" fill="none" {...props} {...getSvgSize(18, 18, props.width)}>
    <Rect
      x={0.5}
      y={1}
      width={11}
      height={11}
      rx={3.5}
      fill="white"
      stroke={props.focusable ? '#3FC58D' : '#8C8C8C'}
    />
    {props.focusable ? (
      <Path
        d="M3 6.64648L4.29289 7.93938C4.68342 8.3299 5.31658 8.3299 5.70711 7.93938L9.14648 4.5"
        stroke="#3FC58D"
        strokeLinecap="round"
      />
    ) : null}
  </Svg>
)

export default IconNoSelect
