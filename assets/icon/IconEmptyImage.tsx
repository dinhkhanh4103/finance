import * as React from 'react'
import Svg, {SvgProps, Path, Rect} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconEmptyImage = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 80 80" fill="none" {...getSvgSize(80, 80, props.width)}>
    <Rect x={0.5} y={0.5} width={79} height={79} rx={11.5} fill="white" />
    <Path
      d="M58.6667 16H21.3333C18.3878 16 16 18.3878 16 21.3333V58.6667C16 61.6122 18.3878 64 21.3333 64H58.6667C61.6122 64 64 61.6122 64 58.6667V21.3333C64 18.3878 61.6122 16 58.6667 16Z"
      stroke="#C6C6C6"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M31.9998 37.3337C34.9454 37.3337 37.3332 34.9458 37.3332 32.0003C37.3332 29.0548 34.9454 26.667 31.9998 26.667C29.0543 26.667 26.6665 29.0548 26.6665 32.0003C26.6665 34.9458 29.0543 37.3337 31.9998 37.3337Z"
      stroke="#C6C6C6"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M64 47.9998L55.7707 39.7705C54.7705 38.7707 53.4142 38.209 52 38.209C50.5858 38.209 49.2295 38.7707 48.2293 39.7705L24 63.9998"
      stroke="#C6C6C6"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Rect x={0.5} y={0.5} width={79} height={79} rx={11.5} stroke="#C6C6C6" strokeDasharray="5 5" />
  </Svg>
)
export default IconEmptyImage
