import React from 'react'
import {FlatList, StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

import AppHeader from 'app/component/header/AppHeader'
import {ParamsRootNav} from 'app/navigation/params'
import BankLinkItem from 'app/screen/bankLinkScreen/components/BankLinkItem'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppButton from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'

const BankLinkScreen = () => {
  const {t} = useTranslation()
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const renderItem = () => <BankLinkItem />

  const addBank = () => {
    navigate('AddBankAccountScreen')
  }
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.BankLink as never) as string} />

      <FlatList
        contentContainerStyle={styles.list}
        data={[0]}
        renderItem={renderItem}
        ListFooterComponent={
          <AppButton
            style={styles.addButton}
            textStyle={styles.addText}
            onPress={addBank}
            text={`+ ${t(LanguageType.AddAccount as never)}`}
            width={400}
            mt={20}
          />
        }
      />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: appSize(AppConstant.APP_ALIGNMENT_DEFAULT),
  },
  addButton: {
    borderColor: light.primary_1,
    borderWidth: 1,
  },
  addText: {
    color: light.primary_1,
    fontSize: 16,
    fontWeight: '500',
  },
})

export default BankLinkScreen
