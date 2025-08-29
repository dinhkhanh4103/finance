import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import TopCarComponent from './TopCarComponent'
import {enumTypeTopCar} from 'app/type'
import ListHeaderBuyCar from './ListHeaderBuyCar'

const TabRentCar = () => (
  <AppBlock flex background={light.white} pt={16}>
    <TopCarComponent
      type={enumTypeTopCar.RENT}
      ListHeaderComponent={<ListHeaderBuyCar type={enumTypeTopCar.RENT} />}
    />
  </AppBlock>
)

export default TabRentCar
