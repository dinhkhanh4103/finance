import {StyleSheet} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import ScreenInformation from './components/ScreenInformation'

const TransactionOwnerInformation = () => (
  <AppBlock background="white" flex pv={10}>
    <ScreenInformation idTap={2} onPress={() => console.log('Tab2')} />
  </AppBlock>
)

export default TransactionOwnerInformation

const styles = StyleSheet.create({})
