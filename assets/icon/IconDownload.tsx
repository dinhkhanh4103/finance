import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, G, Path} from 'react-native-svg'
const IconDownLoad = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <G id="SVGRepo_bgCarrier" strokeWidth={0} />
    <G id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" />
    <G id="SVGRepo_iconCarrier">
      <Path
        d="M5.25589 16C3.8899 15.0291 3 13.4422 3 11.6493C3 9.20008 4.8 6.9375 7.5 6.5C8.34694 4.48637 10.3514 3 12.6893 3C15.684 3 18.1317 5.32251 18.3 8.25C19.8893 8.94488 21 10.6503 21 12.4969C21 14.0582 20.206 15.4339 19 16.2417M12 21V11M12 21L9 18M12 21L15 18"
        stroke="#000000"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  </Svg>
)
export default IconDownLoad
