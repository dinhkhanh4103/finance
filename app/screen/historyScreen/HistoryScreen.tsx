import React, {useEffect, useState} from 'react'
import {StyleSheet, useWindowDimensions} from 'react-native'
import {NavigationState, SceneMap, SceneRendererProps, TabBar, TabView} from 'react-native-tab-view'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import HistoryLoanTab from 'app/screen/historyScreen/tabs/HistoryLoan.Tab'
import HistoryOrderTab from 'app/screen/historyScreen/tabs/HistoryOrder.Tab'
import HistoryPointTab from 'app/screen/historyScreen/tabs/HistoryPoint.Tab'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

type RouteType = {
  key: string
  title: string
}

const HistoryScreen = ({route: routeScreen}: StackScreenProps<ParamsRootNav, 'HistoryScreen'>) => {
  const {params} = routeScreen
  const tabIndex = params?.tabIndex
  const {t} = useTranslation()
  const layout = useWindowDimensions()

  const [index, setIndex] = useState(0)
  const [routes] = useState<RouteType[]>([
    {key: 'tab1', title: t(LanguageType.borrowCapital as never)},
    {key: 'tab2', title: t(LanguageType.buySellCar as never)},
    {key: 'tab3', title: t(LanguageType.Point as never)},
  ])

  const renderScene = SceneMap({
    tab1: HistoryLoanTab,
    tab2: HistoryOrderTab,
    tab3: HistoryPointTab,
  })

  const renderTabBar = (props: SceneRendererProps & {navigationState: NavigationState<RouteType>}) => (
    <TabBar
      {...props}
      style={styles.tabBar}
      indicatorStyle={styles.indicator}
      renderLabel={({route, focused}) => (
        <AppText size={16} color={focused ? light.primary_1 : light.black_04}>
          {route.title}
        </AppText>
      )}
    />
  )

  useEffect(() => {
    if (tabIndex) {
      setIndex(tabIndex)
    }
  }, [tabIndex])

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.History as never) as string} />
      <TabView
        navigationState={{index, routes}}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{width: layout.width}}
        renderTabBar={renderTabBar}
        lazy
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
  tabBar: {
    backgroundColor: 'transparent',
  },
  indicator: {
    backgroundColor: light.primary,
    height: 3,
    borderRadius: 10,
  },
})

export default HistoryScreen
