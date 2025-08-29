import * as React from 'react'
import Svg, {Path, Defs, Mask, Rect} from 'react-native-svg'
import AppConstant from '@smileTech/config/AppConstant'
const IconBorderQr = () => (
  <Svg height="100%" width="100%">
    <Defs>
      <Mask id={'mask'} x={'0'} y={'0'} height="100%" width="100%">
        <Rect height="100%" width="100%" fill={'#fff'} />
        <Rect
          x={AppConstant.WIDTH / 2 - 125}
          y={AppConstant.HEIGHT / 2 - 145}
          width={255}
          height={255}
          fill={'black'}
          rx={10}
          ry={10}
        />
      </Mask>
    </Defs>
    <Rect height="100%" width="100%" fill="rgba(0, 0, 0, 0.4)" mask={'url(#mask)'} />
    <Path
      d="M3 35V15C3 8.37258 8.37258 3 15 3H35M227 3H247C253.627 3 259 8.37258 259 15V35M259 227V247C259 253.627 253.627 259 247 259H227M35 259H15C8.37258 259 3 253.627 3 247V227"
      stroke="#7C9AEA"
      strokeWidth={6}
      strokeLinecap="round"
      fill={'transparent'}
      x={AppConstant.WIDTH / 2 - 128}
      y={AppConstant.HEIGHT / 2 - 148}
    />
  </Svg>
)
export default IconBorderQr
