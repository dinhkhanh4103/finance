import {StyleSheet} from 'react-native'
import React from 'react'
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs'
import AppBlock from '@smileTech/elements/AppBlock'

import TransactionOwnerInformation from './topTab/TransactionOwnerInformation'
import ListHistory from './topTab/ListHistory'
import ChartInvest from '../component/ChartInvest'
const Tab = createMaterialTopTabNavigator()
const CompanyInvestScreen = () => (
  <AppBlock flex ph={12} background="white">
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarActiveTintColor: '#191970',
        tabBarStyle: styles.tabBarStyle,
        tabBarIndicatorStyle: styles.tabBarIndicatorStyle,

        tabBarIndicatorContainerStyle: styles.tabBarIndicatorContainerStyle,
        tabBarPressColor: 'white',
      }}>
      <Tab.Screen name="Trang chủ" component={ChartInvest} />
      <Tab.Screen name="Lịch sử" component={ListHistory} />
      <Tab.Screen name="Hồ sơ" component={TransactionOwnerInformation} />
    </Tab.Navigator>
  </AppBlock>
)

export default CompanyInvestScreen

const styles = StyleSheet.create({
  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: '700',
    margin: 0,
  },
  tabBarStyle: {
    backgroundColor: 'white',
    elevation: 0,
  },
  tabBarIndicatorStyle: {
    backgroundColor: '#191970',
  },
  tabBarIndicatorContainerStyle: {
    elevation: 0,
    marginVertical: 4,
  },
})
