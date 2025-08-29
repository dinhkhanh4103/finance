import React from 'react'
import {StyleSheet} from 'react-native'
import {useTranslation} from 'react-i18next'

import {ResponseHistoryOrder} from 'app/api/product/product.type'
import {orderStatus, orderStatusColor} from 'app/type'

import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import CurrencyFormatter from '@smileTech/utils/CurrencyFormatter'
import DateUtils from '@smileTech/utils/DateUtils'

const HistoryOrderItem = ({item}: {item: ResponseHistoryOrder}) => {
  const {t} = useTranslation()

  return (
    <AppBlock style={styles.container} mt={16}>
      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.primary4} size={16}>
          {DateUtils.formatDate('DD/MM/YYYY HH:mm', item.created_date)}
        </AppText>
        <AppText color={light.black_04} size={14}>
          {item?.product?.name}
        </AppText>
      </AppBlock>

      {/*<AppBlock row space={'between'} center mb={8}>*/}
      {/*  <AppText color={light.black_04} size={14}>*/}
      {/*    {t(LanguageType.Duration)}*/}
      {/*  </AppText>*/}
      {/*  <AppText color={light.black_04} size={14}>*/}
      {/*    /!*{`${item.loan_information.time_loan} ${t(LanguageType.Month)}`}*!/*/}
      {/*  </AppText>*/}
      {/*</AppBlock>*/}

      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.black_04} size={14}>
          {t(LanguageType.Price)}
        </AppText>
        <AppText color={light.primary_3} size={14}>
          {CurrencyFormatter(item?.product?.price_product, ' VNĐ')}
        </AppText>
      </AppBlock>

      <AppBlock row space={'between'} center mb={8}>
        <AppText color={light.black_04} size={14}>
          {t(LanguageType.Status)}
        </AppText>

        <StatusText status={item?.status || 0} deleted={item.deleted || 0} />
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
    color = orderStatusColor.Canceled
  } else {
    switch (status) {
      case orderStatus.Wait_for_processing:
        text = t(LanguageType.WaitForProcessing)
        color = orderStatusColor.Wait_for_processing
        break
      case orderStatus.Processing:
        text = t(LanguageType.Approving)
        color = orderStatusColor.Processing
        break
      case orderStatus.Canceled:
        text = t(LanguageType.Canceled)
        color = orderStatusColor.Canceled
        break
      case orderStatus.Completed:
        text = t(LanguageType.Completed)
        color = orderStatusColor.Completed
        break
      default:
        text = t(LanguageType.WaitForApproval)
        color = orderStatusColor.Wait_for_processing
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

export default HistoryOrderItem
