import {StyleSheet} from 'react-native'
import React from 'react'
import TransactionOwnerInformation from '../loanScreen/investment/topTab/TransactionOwnerInformation'
import AppBlock from '@smileTech/elements/AppBlock'

const ProfileLoanScreen = () => (
  <AppBlock flex background="white">
    <TransactionOwnerInformation />
  </AppBlock>
)

export default ProfileLoanScreen

const styles = StyleSheet.create({})
