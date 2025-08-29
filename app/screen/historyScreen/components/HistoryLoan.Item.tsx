import React from 'react'
import {StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import {ResponseLoanHistory} from 'app/api/loan/loan.type'
import {loanStatus, loanStatusColor} from 'app/type'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import DateUtils from '@smileTech/utils/DateUtils'

const HistoryLoanItem = ({item}: {item: ResponseLoanHistory}) => {
  const {t} = useTranslation()

  return (
    <AppBlock style={styles.container} mt={16}>
      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.primary4} size={16}>
          {DateUtils.formatDate('DD/MM/YYYY HH:mm', item.updated_date)}
        </AppText>
        <AppText color={light.black_04} size={14}>
          {item.code_transaction}
        </AppText>
      </AppBlock>

      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.black_04} size={14}>
          {t(LanguageType.Duration)}
        </AppText>
        <AppText color={light.black_04} size={14}>
          {`${item.loan_information.time_loan} ${t(LanguageType.Month)}`}
        </AppText>
      </AppBlock>

      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.black_04} size={14}>
          {t(LanguageType.Loan)}
        </AppText>
        <AppText color={light.primary_3} size={14}>
          {CurrencyFormatter(item.loan_information.loan_amount, ' VNĐ')}
        </AppText>
      </AppBlock>

      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.black_04} size={14}>
          {t(LanguageType.Status)}
        </AppText>

        <StatusText status={item.status} deleted={item.deleted} />
      </AppBlock>
    </AppBlock>
  )
}

export const StatusText = ({status, deleted}: {status: number; deleted: number}) => {
  const {t} = useTranslation()
  let text: string
  let color: string

  if (deleted === 1) {
    text = t(LanguageType.Canceled)
    color = loanStatusColor.Canceled
  } else {
    switch (status) {
      case loanStatus.Wait_for_approval:
        text = t(LanguageType.WaitForApproval)
        color = loanStatusColor.Wait_for_approval
        break
      case loanStatus.Approving:
        text = t(LanguageType.Approving)
        color = loanStatusColor.Approving
        break
      case loanStatus.Canceled:
        text = t(LanguageType.Canceled)
        color = loanStatusColor.Canceled
        break
      case loanStatus.Disbursed:
        text = t(LanguageType.Disbursed)
        color = loanStatusColor.Disbursed
        break
      // case loanStatus.Paying:
      //   text = t(LanguageType.Paying)
      //   color = loanStatusColor.Paying
      //   break
      case loanStatus.Completed:
        text = t(LanguageType.Completed)
        color = loanStatusColor.Completed
        break
      default:
        text = t(LanguageType.WaitForApproval)
        color = loanStatusColor.Wait_for_approval
        break
    }
  }
  return (
    <AppText color={color} size={14} weight={'500'}>
      {text}
    </AppText>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: light.primary_2,
  },
})

export default HistoryLoanItem
