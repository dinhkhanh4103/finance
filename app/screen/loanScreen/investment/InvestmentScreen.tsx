import {StyleSheet} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import AppText from '@smileTech/elements/AppText'
import AppButton from '@smileTech/elements/AppButton'
import UserInvestScreen from './UserInvestScreen'
import CompanyInvestScreen from './CompanyInvestScreen'
import {StackScreenProps} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {appSize} from '@smileTech/config/AppConstant'
import IconCompany from 'assets/icon/IconCompany'
import IconUserBold from 'assets/icon/IconUserBold'
import LoanInvestScreen from './LoanInvestScreen'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useTranslation} from 'react-i18next'

const InvestmentScreen = ({navigation}: StackScreenProps<ParamsRootNav, 'InvestmentScreen'>) => {
  const {t} = useTranslation()
  const [selectTypeInvest, setSelectTypeInvest] = useState<number | undefined>(undefined)
  const onGoBack = () => {
    selectTypeInvest !== undefined ? setSelectTypeInvest(undefined) : navigation.goBack()
  }
  const dataButton = [
    {name: 'Cá nhân đầu tư', icon: <IconUserBold />, onPress: () => setSelectTypeInvest(0)},
    {name: 'Công ty đầu tư', icon: <IconCompany />, onPress: () => setSelectTypeInvest(1)},
    // {
    //   name: 'Cho vay',
    //   icon: <IconMoney stroke={light.white} width={34} />,
    //   onPress: () => setSelectTypeInvest(2),
    // },
  ]
  const listButton = () => (
    <AppBlock row wrap>
      {dataButton.map((i, index) => (
        <AppButton key={index} primary onPress={i?.onPress} style={styles.wrapBtn}>
          {i?.icon}
          <AppText color="#fff" size={14} ml={8}>
            {i?.name}
          </AppText>
        </AppButton>
      ))}
    </AppBlock>
  )
  const listInvest = () => {
    switch (selectTypeInvest) {
      case 0:
        return <UserInvestScreen />
      case 1:
        return <CompanyInvestScreen />
      case 2:
        return <LoanInvestScreen />
    }
  }

  return (
    <AppBlock flex background="#fff">
      <AppHeader title={t(LanguageType.Investment)} onGoBack={onGoBack} />
      {selectTypeInvest === undefined ? listButton() : listInvest()}
    </AppBlock>
  )
}

export default InvestmentScreen

const styles = StyleSheet.create({
  wrapBtn: {
    flexDirection: 'row',
    width: '45%',
    marginLeft: '3.3%',
    marginBottom: appSize(10),
  },
})
