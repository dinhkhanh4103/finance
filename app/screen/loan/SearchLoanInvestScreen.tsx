import {FlatList, StyleSheet} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import {dataLoanInvest} from './fakeData'
import ItemLoanInvestHome from './components/ItemLoanInvestHome'
import {appSize} from '@smileTech/config/AppConstant'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'

const SearchLoanInvestScreen = () => {
  const renderItem = ({item}: {item: any}) => <ItemLoanInvestHome item={item} />

  return (
    <AppBlock flex background="white">
      <AppHeader title={t(LanguageType.LookingSupport)} />

      <AppBlock>
        <AppInputSearch />
        <FlatList
          data={dataLoanInvest}
          renderItem={renderItem}
          contentContainerStyle={{paddingBottom: appSize(200)}}
        />
      </AppBlock>
    </AppBlock>
  )
}

export default SearchLoanInvestScreen

const styles = StyleSheet.create({})
