import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import TopCarComponent from './TopCarComponent'
import {enumTypeTopCar} from 'app/type'
import ListHeaderBuyCar from './ListHeaderBuyCar'

const TabBuyCar = () => (
  <AppBlock flex background={light.white} pt={16}>
    <TopCarComponent
      type={enumTypeTopCar.SELL}
      ListHeaderComponent={<ListHeaderBuyCar type={enumTypeTopCar.SELL} />}
    />
  </AppBlock>
)

export default TabBuyCar
