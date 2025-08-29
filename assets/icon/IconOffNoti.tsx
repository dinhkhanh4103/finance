import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconOffNoti = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" fill="none" {...props} {...getSvgSize(16, 16, props.width)}>
    <Path
      d="M8.01242 1.94141C5.80575 1.94141 4.01242 3.73474 4.01242 5.94141V7.86807C4.01242 8.27474 3.83908 8.89474 3.63242 9.24141L2.86575 10.5147C2.39242 11.3014 2.71908 12.1747 3.58575 12.4681C6.45908 13.4281 9.55908 13.4281 12.4324 12.4681C13.2391 12.2014 13.5924 11.2481 13.1524 10.5147L12.3857 9.24141C12.1857 8.89474 12.0124 8.27474 12.0124 7.86807V5.94141C12.0124 3.74141 10.2124 1.94141 8.01242 1.94141Z"
      stroke={props.stroke || '#2C2C2C'}
      strokeMiterlimit={10}
      strokeLinecap="round"
    />
    <Path
      d="M9.24792 2.13297C9.04125 2.07297 8.82792 2.0263 8.60792 1.99964C7.96792 1.91964 7.35458 1.9663 6.78125 2.13297C6.97458 1.63964 7.45458 1.29297 8.01458 1.29297C8.57458 1.29297 9.05458 1.63964 9.24792 2.13297Z"
      stroke={props.stroke || '#2C2C2C'}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10.0117 12.707C10.0117 13.807 9.11172 14.707 8.01172 14.707C7.46505 14.707 6.95838 14.4804 6.59838 14.1204C6.23838 13.7604 6.01172 13.2537 6.01172 12.707"
      stroke={props.stroke || '#2C2C2C'}
      strokeMiterlimit={10}
    />
    <Path
      d="M13.9987 1.33203L1.33203 14.6654"
      stroke={props.stroke || '#2C2C2C'}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconOffNoti
