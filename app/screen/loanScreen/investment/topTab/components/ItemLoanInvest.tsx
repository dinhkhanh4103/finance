import {StyleSheet} from 'react-native'
import React from 'react'
import {appSize} from '@smileTech/config/AppConstant'
import light from '@smileTech/theme/light'
import AppText from '@smileTech/elements/AppText'
import AppBlock from '@smileTech/elements/AppBlock'
import {moneyFormat} from '@smileTech/helpers/numberHelper'
import IconUserBold from 'assets/icon/IconUserBold'
import {useNavigation} from '@react-navigation/native'
import {ParamsRootNav} from 'app/navigation/params'
import {StackNavigationProp} from '@react-navigation/stack'
import {FundTypeInvestor} from 'app/api/loan/loan.type'
import DateUtils from '@smileTech/utils/DateUtils'
import DataUtils from '@smileTech/utils/DataUtils'
import AppButton from '@smileTech/elements/AppButton'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'

export const _status = (status: number) => {
  switch (status) {
    case 1:
      return t(LanguageType.Pendingapproval)
    case 2:
      return t(LanguageType.Underreview)
    case 3:
      return t(LanguageType.cancelled)
    case 4:
      return t(LanguageType.disbursed)
    case 5:
      return t(LanguageType.complete)
  }
}
export default function ItemLoanInvest({item}: {item: FundTypeInvestor}) {
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const borrower_information = item?.loan_application?.borrower_information
  const loan_information = item?.loan_application?.loan_information

  return (
    <AppBlock style={styles.wrapContainer}>
      <AppBlock row space="between">
        <AppBlock row center mb={8}>
          <AppBlock style={styles.wrapAvt}>
            <IconUserBold stroke={light.black_04} width={44} />
          </AppBlock>

          <AppBlock ml={8}>
            <AppText style={styles.textInfo} size={14}>
              {borrower_information?.full_name}
            </AppText>
            <AppBlock row center>
              <AppText mb={3}>75 điểm</AppText>
              <AppBlock padding={3} background={light.call} center radius={5} ml={8}>
                <AppText color="#fff">{t(LanguageType.reputation)}</AppText>
              </AppBlock>
            </AppBlock>
          </AppBlock>
        </AppBlock>
        <AppButton
          onPress={() => navigate('LoanProfileScreen', {id: item.id})}
          text={t(LanguageType.Viewprofile)}
          primary
          style={styles.wrapBtnProfile}
          radius={6}
        />
      </AppBlock>
      {/* text */}
      <AppBlock mt={5}>
        <AppBlock row space="between">
          <AppText style={styles.textInfo}>
            {t(LanguageType.Requestdate)}:{' '}
            {DateUtils.formatDate('DD/MM/YYYY', borrower_information?.created_date)}
          </AppText>
          <AppText weight="500" color={light.primary}>
            {_status(item?.loan_application.status)}{' '}
          </AppText>
        </AppBlock>
        <AppText style={styles.textInfo}>
          {t(LanguageType.Investmentlevel)}:{' '}
          <AppText weight="600" size={13}>
            {moneyFormat(loan_information?.loan_amount, '.')}{' '}
          </AppText>
        </AppText>
        <AppText style={styles.textInfo}>
          {t(LanguageType.Limit)}:{' '}
          <AppText weight="600">
            {loan_information?.time_loan} {t(LanguageType.month)}
          </AppText>
        </AppText>
        <AppText>
          {t(LanguageType.Profit)}:{' '}
          <AppText weight="600">{DataUtils.formatMoney(loan_information?.total_profit)}</AppText>
        </AppText>
      </AppBlock>
    </AppBlock>
  )
}
const styles = StyleSheet.create({
  wrapContainer: {
    borderWidth: 1,
    borderRadius: appSize(10),
    borderColor: light.inputBorder,
    padding: appSize(10),
    marginBottom: appSize(16),
  },
  wrapAvt: {
    borderWidth: 1,
    borderRadius: appSize(100),
    borderColor: light.inputBorder,
  },
  //   avt: {
  //     height: appSize(50),
  //     width: appSize(50),
  //     borderRadius: appSize(30),
  //   },
  textInfo: {
    marginBottom: appSize(6),
  },
  wrapBtnProfile: {
    height: appSize(30),
    width: appSize(100),
    marginTop: appSize(12),
  },
})
