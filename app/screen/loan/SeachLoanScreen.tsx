import {FlatList, StyleSheet, TextStyle, TouchableOpacity, ViewStyle} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import {appSize} from '@smileTech/config/AppConstant'
import ItemLoanRequestHome from './components/ItemLoanRequestHome'
import {dataRequestLoan} from './fakeData'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'

const SearchLoanScreen = () => {
  const [indexCate, setIndexCate] = useState(0)
  const dataFilter = [
    t(LanguageType.all),
    t(LanguageType.spSchool),
    t(LanguageType.spWork),
    t(LanguageType.spBuy),
  ]
  const renderItem = ({item}: {item: any}) => <ItemLoanRequestHome item={item} type={indexCate} />
  const bgStyleCateChoose: ViewStyle = {backgroundColor: light?.primary}
  const textStyleChoose: TextStyle = {color: light?.white}
  const headerScreen = () => (
    <AppBlock row center mt={12}>
      {dataFilter.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[index === indexCate && bgStyleCateChoose, styles.wrapItemCate]}
          onPress={() => setIndexCate(index)}>
          <AppText style={index === indexCate && textStyleChoose}>{item}</AppText>
        </TouchableOpacity>
      ))}
    </AppBlock>
  )
  return (
    <AppBlock flex background="white">
      <AppHeader title={t(LanguageType.LookGrants)} />
      <AppBlock>
        <AppInputSearch />
        <FlatList
          data={dataRequestLoan}
          ListHeaderComponent={headerScreen}
          renderItem={renderItem}
          contentContainerStyle={{paddingHorizontal: appSize(12), paddingBottom: appSize(200)}}
        />
      </AppBlock>
    </AppBlock>
  )
}

export default SearchLoanScreen

const styles = StyleSheet.create({
  wrapItemCate: {
    borderWidth: 1,
    padding: appSize(5),
    borderColor: light?.border,
    borderRadius: appSize(6),
    marginRight: appSize(8),
  },
})
