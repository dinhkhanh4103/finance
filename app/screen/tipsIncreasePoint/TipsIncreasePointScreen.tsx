import React, {ReactNode, useState} from 'react'
import {StyleSheet, useWindowDimensions} from 'react-native'
import {NavigationState, SceneMap, SceneRendererProps, TabBar, TabView} from 'react-native-tab-view'
import {useTranslation} from 'react-i18next'

import AppHeader from 'app/component/header/AppHeader'
import VerifyTab from 'app/screen/tipsIncreasePoint/tabs/Verify.Tab'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CreditTab from 'app/screen/tipsIncreasePoint/tabs/Credit.Tab'
import PurchaseTab from 'app/screen/tipsIncreasePoint/tabs/Purchase.Tab'
import AboutTab from './tabs/About.Tab'

export type TipItemProps = {
  icon: ReactNode
  description: string
  point: number
  status: number
  onPress?: () => void
}

const TipsIncreasePointScreen = () => {
  const {t} = useTranslation()
  const layout = useWindowDimensions()

  const [index, setIndex] = useState(0)
  const [routes] = useState([
    {key: 'tab1', title: t(LanguageType.Verify as never)},
    {key: 'tab2', title: t(LanguageType.Credit as never)},
    {key: 'tab3', title: t(LanguageType.Purchase as never)},
    {key: 'tab4', title: t(LanguageType.Service as never)},
  ])

  const renderScene = SceneMap({
    tab1: VerifyTab,
    tab2: CreditTab,
    tab3: PurchaseTab,
    tab4: AboutTab,
  })

  const renderTabBar = (props: SceneRendererProps & {navigationState: NavigationState<never>}) => (
    <TabBar
      {...props}
      style={styles.tabBar}
      indicatorStyle={styles.indicator}
      renderLabel={({route, focused}) => (
        <AppText size={16} color={focused ? light.primary_1 : light.black_04} weight={'500'}>
          {route.title}
        </AppText>
      )}
    />
  )

  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.TipsIncreasePoints as never) as string} />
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

export default TipsIncreasePointScreen
