import React from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import TipsIncreasePointItem from 'app/screen/tipsIncreasePoint/components/TipsIncreasePoint.Item'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {LanguageType} from '@smileTech/languages/locales/type'
import IconBuyCar from 'assets/icon/IconBuyCar'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import AppBlock from '@smileTech/elements/AppBlock'
import {ParamsRootNav} from 'app/navigation/params'
import light from '@smileTech/theme/light'

const PurchaseTab = () => {
  const {t} = useTranslation()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const onGoToBuy = () => {
    navigate('BuyOrSaleCarScreen')
  }
  // return <FlatList data={data} renderItem={renderItem} contentContainerStyle={styles.container} />
  return (
    <AppBlock flex background={light.white}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TipsIncreasePointItem
          onPress={onGoToBuy}
          icon={<IconBuyCar width={32} />}
          description={t(LanguageType.buySellCar)}
          point={35}
          status={2}
        />
      </ScrollView>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
    paddingTop: appSize(10),
  },
})

export default PurchaseTab
