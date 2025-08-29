import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, G, Path, Defs, ClipPath} from 'react-native-svg'
const IconCompany = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <G fill="#fff" clipPath="url(#a)">
      <Path d="M9 7h2v2H9V7ZM11 11H9v2h2v-2ZM13 11h2v2h-2v-2ZM15 7h-2v2h2V7Z" />
      <Path
        fillRule="evenodd"
        d="M12.447 2.106a1 1 0 0 0-.894 0l-6 3A1 1 0 0 0 5 6v6H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2V6a1 1 0 0 0-.553-.894l-6-3ZM15 20h2V6.618l-5-2.5-5 2.5V20h2v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4Zm-2 0v-3h-2v3h2Zm-9-6h1v6H4v-6Zm16 0h-1v6h1v-6Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M2 2h20v20H2z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconCompany
