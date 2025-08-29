import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Rect, G, Path, Defs, ClipPath} from 'react-native-svg'
const IconFacebook = (props: SvgProps) => (
  <Svg viewBox="0 0 80 48" fill="none" {...props} {...getSvgSize(80, 48, props.width)}>
    <Rect x={0.5} y={0.5} width={79} height={47} rx={7.5} fill="white" />
    <G clipPath="url(#clip0_49_28544)">
      <Path
        d="M56 24C56 15.1635 48.8365 8 40 8C31.1635 8 24 15.1634 24 24C24 31.986 29.851 38.6054 37.5 39.8056V28.625H33.4375V24H37.5V20.475C37.5 16.465 39.8888 14.25 43.5434 14.25C45.294 14.25 47.125 14.5625 47.125 14.5625V18.5H45.1075C43.1198 18.5 42.5 19.7334 42.5 20.9987V24H46.9375L46.2281 28.625H42.5V39.8056C50.149 38.6054 56 31.9861 56 24Z"
        fill="#1877F2"
      />
      <Path
        d="M46.2281 28.625L46.9375 24H42.5V20.9987C42.5 19.7332 43.1199 18.5 45.1075 18.5H47.125V14.5625C47.125 14.5625 45.294 14.25 43.5434 14.25C39.8888 14.25 37.5 16.465 37.5 20.475V24H33.4375V28.625H37.5V39.8056C38.327 39.9352 39.1629 40.0002 40 40C40.8371 40.0002 41.673 39.9353 42.5 39.8056V28.625H46.2281Z"
        fill="white"
      />
    </G>
    <Rect x={0.5} y={0.5} width={79} height={47} rx={7.5} stroke="#7C9AEA" />
    <Defs>
      <ClipPath id="clip0_49_28544">
        <Rect width={32} height={32} fill="white" transform="translate(24 8)" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconFacebook
