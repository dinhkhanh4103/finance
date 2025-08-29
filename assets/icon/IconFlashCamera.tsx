import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconFlashCamera = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 33 32" fill="none" {...getSvgSize(33, 32, props.width)}>
    <Path
      d="M24.2459 4.80387C24.9406 3.92521 24.2859 2.66654 23.1312 2.66654H14.1766C13.9341 2.66477 13.6952 2.72541 13.483 2.84263C13.2707 2.95985 13.0922 3.12971 12.9646 3.33588L6.18856 14.6105C5.65389 15.4985 6.32589 16.6065 7.39923 16.6065H11.9712L7.66456 27.3599C7.04189 28.7199 8.72456 29.9639 9.85523 28.9799L27.3339 12.4412H18.2019L24.2459 4.80387Z"
      stroke="white"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconFlashCamera
