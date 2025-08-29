import light from '@smileTech/theme/light'
import {AnimationObject} from 'lottie-react-native'

export interface OnboardingData {
  id: number
  animation: AnimationObject
  text: string
  textColor: string
  backgroundColor: string
}

const data: OnboardingData[] = [
  {
    id: 1,
    animation: require('../assets/animations/hello.json'),
    text: 'Welcome to FTC Finance',
    textColor: '#005b4f',
    backgroundColor: light.bgHeaderMain,
  },
  {
    id: 2,
    animation: require('../assets/animations/Lottie1.json'),
    text: 'Dễ dàng, quy trình nhanh chóng, chi phí thấp',
    // text: 'Vay dễ, lãi thấp, giải ngân nhanh',
    textColor: '#005b4f',
    backgroundColor: light.success,
  },
  {
    id: 3,
    animation: require('../assets//animations/Lottie2.json'),
    text: 'Ưu đãi hấp dẫn',
    textColor: '#1e2169',
    // backgroundColor: '#fff',
    backgroundColor: '#bae4fd',
  },
  {
    id: 4,
    animation: require('../assets//animations/Lottie3.json'),
    text: 'Dịch vụ tốt nhất',
    textColor: '#F15937',
    backgroundColor: '#faeb8a',
  },
]

export default data
