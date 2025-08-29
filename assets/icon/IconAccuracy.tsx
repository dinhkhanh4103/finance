import {getSvgSize} from '@smileTech/helpers/sizeHelper'
import * as React from 'react'
import Svg, {SvgProps, Path, G, Rect, Defs, ClipPath} from 'react-native-svg'
const IconAccuracy = (props: SvgProps) => (
  <Svg viewBox="0 0 66 66" fill="none" {...props} {...getSvgSize(66, 66, props.width)}>
    <Path
      d="M49 65H57C61.4183 65 65 61.4183 65 57V49M17 65H9C4.58172 65 1 61.4183 1 57V49M17 1H9C4.58172 1 1 4.58172 1 9V17M49 1H57C61.4183 1 65 4.58172 65 9V17"
      stroke="#FFB321"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <G clipPath="url(#clip0_1_3)">
      <Rect x={9} y={9} width={48} height={48} rx={6} fill="#F4F4F4" />
      <Path
        d="M10 57H55.763C54.6808 43.5494 54.3716 47.1826 38.9111 39.3751V36.283C40.1479 35.4327 41.3848 33.4228 41.8486 30.2534C42.0547 30.2019 42.467 29.8978 42.467 29.0939C43.3946 26.8521 44.3996 23.6054 42.6216 24.2238C44.0903 15.257 41.5394 13.7109 36.2055 11.7781C32.9588 10.6017 27.3157 10.5879 27.3157 12.9379C21.3634 14.5613 22.3684 20.5754 23.296 24.5333C22.1365 23.8376 21.5335 25.3527 23.1414 28.9395C23.1156 29.3001 23.2032 30.0677 23.7598 30.2534C24.1463 32.1862 25.0585 35.6957 26.8519 36.747V39.3751C13.6332 46.6417 10.6184 41.7717 10 57Z"
        fill="#7C9AEA"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_1_3">
        <Rect x={9} y={9} width={48} height={48} rx={6} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default IconAccuracy
