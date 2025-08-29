import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconHome = (props: SvgProps) => (
  <Svg viewBox="0 0 75 75" fill="none" {...props} {...getSvgSize(75, 75, props.width)}>
    <Path
      d="M34.52 28.34L29.13 32.54C28.23 33.24 27.5 34.73 27.5 35.86V43.27C27.5 45.59 29.39 47.49 31.71 47.49H43.29C45.61 47.49 47.5 45.59 47.5 43.28V36C47.5 34.79 46.69 33.24 45.7 32.55L39.52 28.22C38.12 27.24 35.87 27.29 34.52 28.34Z"
      stroke={props.stroke ?? '#8C8C8C'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M37.5 43.49V40.49"
      stroke={props.stroke ?? '#8C8C8C'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconHome
