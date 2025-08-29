import {useWindowDimensions} from 'react-native'
import React, {useEffect, useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import {useTranslation} from 'react-i18next'
import AppHeader from 'app/component/header/AppHeader'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import TabImage from './TabImage'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import TabLink from './TabLink'
import TabFile from './TabFile'

const WarehouseScreen = ({route}: StackScreenProps<ParamsRootNav, 'WarehouseScreen'>) => {
  const {t} = useTranslation()
  const {id} = route.params
  const layout = useWindowDimensions()

  const [index, setIndex] = useState(0)
  const [routes, setRoutes] = React.useState([
    {key: 'first', title: t(LanguageType.WarehouseFile), id: id},
    {key: 'second', title: t(LanguageType.File), id: id},
    {key: 'third', title: t(LanguageType.Link), id: id},
  ])

  const renderScene = SceneMap({
    first: TabImage,
    second: TabFile,
    third: TabLink,
  })
  useEffect(() => {
    setRoutes([
      {key: 'first', title: t(LanguageType.WarehouseFile), id: id},
      {key: 'second', title: t(LanguageType.File), id: id},
      {key: 'third', title: t(LanguageType.Link), id: id},
    ])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={{backgroundColor: light.primary}}
      style={{backgroundColor: light.transparent, shadowColor: light.white}}
      renderLabel={({route: routeLabel, focused}) => (
        <AppText color={focused ? light.primary : light.textSignUp1} size={12} weight="500">
          {routeLabel.title}
        </AppText>
      )}
    />
  )
  return (
    <AppBlock flex background={light.white}>
      <AppHeader title={t(LanguageType.Warehouse)} />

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

export default WarehouseScreen
