import React from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import AppBlock from '@smileTech/elements/AppBlock'
import {ParamsRootNav} from 'app/navigation/params'
import light from '@smileTech/theme/light'
import EmptyData from 'app/component/animation/EmptyData'

const AboutTab = () => {
  const {t} = useTranslation()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  // return <FlatList data={data} renderItem={renderItem} contentContainerStyle={styles.container} />
  return (
    <AppBlock flex background={light.white}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <EmptyData />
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

export default AboutTab
