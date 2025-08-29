import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import HeaderMain from 'app/component/headerMain/HeaderMain'
import light from '@smileTech/theme/light'

import NotificationBiometrics from '../authScreen/component/NotificationBiometrics'
import TopCarComponent from '../buyOrSaleCar/component/TopCarComponent'

const HomeScreen = () => (
  <AppBlock flex background={light.white}>
    <HeaderMain />
    <TopCarComponent param={{page_index: 1, page_size: 15}} />
    <NotificationBiometrics />
  </AppBlock>
)

export default HomeScreen
