import {ImageBackground, ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {dataRequestLoan} from '../fakeData'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import ItemLoanRequestHome from './ItemLoanRequestHome'
import light from '@smileTech/theme/light'
import {appSize} from '@smileTech/config/AppConstant'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
type TypePropCateLoanHome = {
  title: string
}
const LoanRequestListItemHome = ({title}: TypePropCateLoanHome) => {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const dataFake = dataRequestLoan

  return (
    <AppBlock>
      <AppBlock row space="between" center>
        <AppText size={18} bold>
          {title}
        </AppText>
        <TouchableOpacity onPress={() => navigate('SearchLoanScreen')}>
          <AppText color={light.primary}>{t(LanguageType.seeMore)}</AppText>
        </TouchableOpacity>
      </AppBlock>
      {/*  */}
      <AppBlock>
        <ImageBackground
          tintColor={light.primary}
          source={require('../../../../assets/image/bg_swipe_paint.png')}
          style={styles.bgImageTitle}>
          <AppText color="#fff" size={16} weight="500" mt={8} mb={5}>
            {t(LanguageType.spSchool)}
          </AppText>
        </ImageBackground>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* list item*/}
          {dataFake.map((item, index) => (
            <ItemLoanRequestHome
              type={1}
              key={index}
              item={item}
              styleContainer={{marginRight: appSize(12)}}
            />
          ))}
        </ScrollView>
      </AppBlock>
      {/*  */}
      <AppBlock>
        <ImageBackground
          tintColor={light.primary}
          source={require('../../../../assets/image/bg_swipe_paint.png')}
          style={styles.bgImageTitle}>
          <AppText color="#fff" size={16} weight="500" mt={8} mb={5}>
            {t(LanguageType.spWork)}
          </AppText>
        </ImageBackground>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* list item*/}
          {dataFake.map((item, index) => (
            <ItemLoanRequestHome
              type={2}
              key={index}
              item={item}
              styleContainer={{marginRight: appSize(12)}}
            />
          ))}
        </ScrollView>
      </AppBlock>
      {/*  */}
      <AppBlock>
        <ImageBackground
          tintColor={light.primary}
          source={require('../../../../assets/image/bg_swipe_paint.png')}
          style={styles.bgImageTitle}>
          <AppText color="#fff" size={16} weight="500" mt={8} mb={5}>
            {t(LanguageType.spBuy)}
          </AppText>
        </ImageBackground>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* list item*/}
          {dataFake.map((item, index) => (
            <ItemLoanRequestHome
              type={3}
              key={index}
              item={item}
              styleContainer={{marginRight: appSize(12)}}
            />
          ))}
        </ScrollView>
      </AppBlock>
      {/*  */}
    </AppBlock>
  )
}

export default LoanRequestListItemHome

const styles = StyleSheet.create({
  bgImageTitle: {
    width: appSize(190),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: appSize(10),
  },
})
