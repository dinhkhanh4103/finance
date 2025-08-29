import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
const IconQuestion = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <Path
      d="M10.125 8.87499C10.125 8.54663 10.2113 8.22404 10.3752 7.9395C10.5391 7.65495 10.7748 7.41843 11.0588 7.2536C11.3428 7.08877 11.6651 7.00141 11.9934 7.00026C12.3218 6.9991 12.6447 7.0842 12.9298 7.24704C13.215 7.40988 13.4523 7.64474 13.6182 7.92813C13.7841 8.21152 13.8726 8.5335 13.875 8.86185C13.8773 9.1902 13.7934 9.51341 13.6316 9.79914C13.4698 10.0849 13.2358 10.3231 12.953 10.49C12.478 10.771 12 11.198 12 11.75V13"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M12 17C12.5523 17 13 16.5523 13 16C13 15.4477 12.5523 15 12 15C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17Z"
      fill="#8C8C8C"
    />
    <Path
      d="M7 3.33801C8.51952 2.45891 10.2445 1.99731 12 2.00001C17.523 2.00001 22 6.47701 22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 10.179 2.487 8.47001 3.338 7.00001"
      stroke="#8C8C8C"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </Svg>
)
export default IconQuestion
