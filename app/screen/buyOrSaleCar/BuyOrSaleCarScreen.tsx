import React, {useState} from 'react'
import {useWindowDimensions} from 'react-native'
import {TabView, SceneMap, TabBar} from 'react-native-tab-view'
import light from '@smileTech/theme/light'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'
import AppBlock from '@smileTech/elements/AppBlock'
import TabBuyCar from './component/TabBuyCar'
import TabRentCar from './component/TabRentCar'

const BuyOrSaleCarScreen = () => {
  const {top} = useSafeAreaInsets()
  const {t} = useTranslation()

  const layout = useWindowDimensions()

  const [index, setIndex] = useState(0)
  const [routes] = React.useState([
    {key: 'first', title: t(LanguageType.BuyCar)},
    {key: 'second', title: t(LanguageType.CarRental)},
  ])

  const renderScene = SceneMap({
    first: TabBuyCar,
    second: TabRentCar,
  })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={{backgroundColor: light.primary}}
      style={{backgroundColor: light.transparent, shadowColor: light.white}}
      renderLabel={({route, focused}) => (
        <AppText color={focused ? light.primary : light.textSignUp1} size={14} weight="500">
          {route.title}
        </AppText>
      )}
    />
  )
  return (
    <AppBlock flex background={light.white} pt={top}>
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: layout.width}}
        renderTabBar={renderTabBar}
      />
    </AppBlock>
  )
}

export default BuyOrSaleCarScreen
