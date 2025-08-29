import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path, G, ClipPath, Rect, Defs} from 'react-native-svg'
const IconService = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" fill="none" {...props} {...getSvgSize(24, 24, props.width)}>
    <G clipPath="url(#clip0_184_1849)">
      <Path
        d="M14.572 10.2949H21.4291C21.9025 10.2949 22.2863 10.6784 22.2863 11.1514V21.4285C22.2863 21.9015 21.9025 22.2849 21.4291 22.2849H14.572C14.0986 22.2849 13.7148 21.9015 13.7148 21.4285V11.1514C13.7148 10.6784 14.0986 10.2949 14.572 10.2949Z"
        fill="#284BAC"
        stroke="#284BAC"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M21.4291 1.71387H14.572C14.0986 1.71387 13.7148 2.0973 13.7148 2.5703V6.01314C13.7148 6.48613 14.0986 6.86957 14.572 6.86957H21.4291C21.9025 6.86957 22.2863 6.48613 22.2863 6.01314V2.5703C22.2863 2.0973 21.9025 1.71387 21.4291 1.71387Z"
        stroke="#FFB321"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.42913 1.71387H2.57199C2.0986 1.71387 1.71484 2.0973 1.71484 2.5703V12.8474C1.71484 13.3204 2.0986 13.7039 2.57199 13.7039H9.42913C9.90252 13.7039 10.2863 13.3204 10.2863 12.8474V2.5703C10.2863 2.0973 9.90252 1.71387 9.42913 1.71387Z"
        fill="#284BAC"
        stroke="#284BAC"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.42913 17.1299H2.57199C2.0986 17.1299 1.71484 17.5133 1.71484 17.9863V21.4292C1.71484 21.9021 2.0986 22.2856 2.57199 22.2856H9.42913C9.90252 22.2856 10.2863 21.9021 10.2863 21.4292V17.9863C10.2863 17.5133 9.90252 17.1299 9.42913 17.1299Z"
        stroke="#FFB321"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_184_1849">
        <Rect width={24} height={24} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconService
