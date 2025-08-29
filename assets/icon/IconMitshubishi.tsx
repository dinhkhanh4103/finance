import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, G, Path} from 'react-native-svg'
const IconMitshubishi = (props: SvgProps) => (
  <Svg
    viewBox="8 -27 480 480"
    xmlns="http://www.w3.org/2000/svg"
    fill="#000000"
    {...props}
    {...getSvgSize(48, 48, props.width)}>
    <G id="SVGRepo_bgCarrier" strokeWidth={0} />
    <G id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" />
    <G id="SVGRepo_iconCarrier">
      <Path
        d="M248 6l82 139-82 139-82-138L248 6zm0 278h160l80 136H328l-80-136zm0 0H88L8 420h160l80-136z"
        fill="#000000"
      />
    </G>
  </Svg>
)
export default IconMitshubishi
