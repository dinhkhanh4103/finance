import * as React from 'react'
import Svg, {SvgProps, Path, LinearGradient, Defs, Stop} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconLocationGradient = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 158 205" fill="none" {...getSvgSize(158, 205, props.width)}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M133.138 55.1291C133.138 85.0284 79 160.698 79 160.698C79 160.698 24.8621 85.0284 24.8621 55.1291C24.8621 25.2299 49.1004 0.991211 79 0.991211C108.9 0.991211 133.138 25.2299 133.138 55.1291ZM104.264 55.1291C104.264 69.0822 92.9531 80.3935 79 80.3935C65.0469 80.3935 53.7356 69.0822 53.7356 55.1291C53.7356 41.1761 65.0469 29.8648 79 29.8648C92.9531 29.8648 104.264 41.1761 104.264 55.1291Z"
      fill="url(#paint0_linear_160_2043)"
    />
    <Path
      d="M136.747 162.954C136.747 175.163 110.893 185.06 79 185.06C47.1072 185.06 21.2529 175.163 21.2529 162.954C21.2529 156.573 28.316 150.822 39.6127 146.787C16.2247 152.1 0.5 161.998 0.5 173.33C0.5 190.273 35.6456 204.008 79 204.008C122.354 204.008 157.5 190.273 157.5 173.33C157.5 161.998 141.775 152.1 118.387 146.787C129.684 150.822 136.747 156.573 136.747 162.954Z"
      fill="url(#paint1_linear_160_2043)"
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_160_2043"
        x1={79}
        y1={0.991211}
        x2={79}
        y2={204.008}
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#76E6FF" />
        <Stop offset={1} stopColor="#4F85FF" />
      </LinearGradient>
      <LinearGradient
        id="paint1_linear_160_2043"
        x1={79}
        y1={0.991211}
        x2={79}
        y2={204.008}
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#76E6FF" />
        <Stop offset={1} stopColor="#4F85FF" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default IconLocationGradient
