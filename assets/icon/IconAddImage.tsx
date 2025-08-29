import * as React from 'react'
import Svg, {SvgProps, Path} from 'react-native-svg'
import {getSvgSize} from '@smileTech/helpers/sizeHelper'
const IconAddImage = (props: SvgProps) => (
  <Svg {...props} viewBox="0 0 14 14" fill="none" {...getSvgSize(14, 14, props.width)}>
    <Path
      d="M8.33333 3.66667H8.34M5.66667 11.6667H3C2.46957 11.6667 1.96086 11.456 1.58579 11.0809C1.21071 10.7058 1 10.1971 1 9.66667V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H9.66667C10.1971 1 10.7058 1.21071 11.0809 1.58579C11.456 1.96086 11.6667 2.46957 11.6667 3V5.66667"
      stroke={props.stroke || 'white'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M1 8.33289L3.66667 5.66623C4.28533 5.07089 5.048 5.07089 5.66667 5.66623L7.66667 7.66623L8.33333 6.99956C8.54 6.80089 8.76267 6.66823 8.99133 6.60223M10.6133 8.73956C10.7433 8.60955 10.8977 8.50642 11.0675 8.43606C11.2374 8.3657 11.4195 8.32949 11.6033 8.32949C11.7872 8.32949 11.9693 8.3657 12.1391 8.43606C12.309 8.50642 12.4633 8.60955 12.5933 8.73956C12.7233 8.86957 12.8265 9.02391 12.8968 9.19378C12.9672 9.36364 13.0034 9.5457 13.0034 9.72956C13.0034 9.91342 12.9672 10.0955 12.8968 10.2653C12.8265 10.4352 12.7233 10.5896 12.5933 10.7196L10.3333 12.9996H8.33333V10.9996L10.6133 8.73956Z"
      stroke={props.stroke || 'white'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)
export default IconAddImage
