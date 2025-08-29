import React from 'react'
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'

import {MotiView} from 'moti'

import {useGetOrderInfo} from 'app/api/product/product'
import HandleLoading from 'app/component/modal/HandleLoading'
import {orderStatus, orderStatusColor} from 'app/type'
import IconModal from 'assets/icon/IconModal'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DateUtils from '@smileTech/utils/DateUtils'
import DataUtils from '@smileTech/utils/DataUtils'

type Props = {
  id: number
  isVisible: boolean
  onClose: () => void
  onCancel: () => void
}

type ItemProps = {
  title: string
  text: string
  size?: number
  color?: string
  weight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900'
    | undefined
  hidden?: boolean
}

enum PaymentForm {
  Installment = 1,
}

const ModalOrderDetail = ({id, isVisible, onClose, onCancel}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {data: dataOrderInfo, isLoading} = useGetOrderInfo(id)
  let textStatus: string
  let colorStatus: string

  if (dataOrderInfo?.data?.deleted === 1) {
    textStatus = t(LanguageType.Canceled)
    colorStatus = orderStatusColor.Canceled
  } else {
    switch (dataOrderInfo?.data?.status) {
      case orderStatus.Wait_for_processing:
        textStatus = t(LanguageType.WaitForProcessing)
        colorStatus = orderStatusColor.Wait_for_processing
        break
      case orderStatus.Processing:
        textStatus = t(LanguageType.Approving)
        colorStatus = orderStatusColor.Processing
        break
      case orderStatus.Canceled:
        text = t(LanguageType.Canceled)
        color = orderStatusColor.Canceled
        break
      case orderStatus.Completed:
        textStatus = t(LanguageType.Completed)
        colorStatus = orderStatusColor.Completed
        break
      default:
        textStatus = t(LanguageType.WaitForApproval)
        colorStatus = orderStatusColor.Wait_for_processing
        break
    }
  }
  const data: ItemProps[] = [
    {title: t(LanguageType.CarName) as string, text: dataOrderInfo?.data?.product?.name || ''},
    {
      title: t(LanguageType.Buyer) as string,
      text: dataOrderInfo?.data?.user?.full_name || '',
    },
    {
      title: t(LanguageType.Seller) as string,
      text: dataOrderInfo?.data?.seller?.full_name || '',
    },
    {
      title: t(LanguageType.PurchaseForm) as string,
      text:
        dataOrderInfo?.data?.type === PaymentForm.Installment
          ? t(LanguageType.Installment)
          : t(LanguageType.LumpSum),
    },
    {
      title: t(LanguageType.Moment) as string,
      text: DateUtils.formatDate('DD/MM/YYYY HH:mm', dataOrderInfo?.data?.created_date),
    },
    {
      title: t(LanguageType.AmountOfMoney) as string,
      text: DataUtils.formatMoney(dataOrderInfo?.data?.product?.price_product, ' VNĐ'),
      size: 16,
      color: light.primary_3,
      weight: '600',
    },
    {
      title: t(LanguageType.RecurringPayment) as string,
      text: DataUtils.formatMoney(
        dataOrderInfo?.data?.loan_application?.loan_information?.payment_per_period,
        ' VNĐ',
      ),
      hidden: !dataOrderInfo?.data?.loan_application,
    },
    {
      title: t(LanguageType.Duration) as string,
      text: `${dataOrderInfo?.data?.loan_application?.loan_information?.time_loan || 0} ${t(
        LanguageType.Month,
      )}`,
      hidden: !dataOrderInfo?.data?.loan_application,
    },
    {
      title: t(LanguageType.Status) as string,
      text: textStatus,
      size: 16,
      color: colorStatus,
      weight: '500',
    },
  ]

  const renderItem = ({item, index}: {item: ItemProps; index: number}) => {
    if (item.hidden) {
      return <AppBlock />
    }
    return (
      <MotiView
        from={{opacity: 0, translateY: 50}}
        animate={{opacity: 1, translateY: 0}}
        transition={{delay: 50 + index * 50}}>
        <Item
          title={item.title}
          text={item.text}
          size={item.size || 14}
          color={item.color}
          weight={item.weight}
        />
      </MotiView>
    )
  }

  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackdropPress={onClose}
      useNativeDriver
      statusBarTranslucent
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      hideModalContentWhileAnimating
      deviceHeight={AppConstant.HEIGHT}
      style={styles.container}>
      {isLoading ? (
        <HandleLoading isVisible={true} />
      ) : (
        <AppBlock
          background={'white'}
          radius={24}
          width={428}
          padding={AppConstant.APP_ALIGNMENT_DEFAULT}
          pb={bottom + AppConstant.BOTTOM || 10}>
          <AppBlock style={styles.header}>
            <IconModal />
          </AppBlock>

          <FlatList data={data} renderItem={renderItem} />

          <AppBlock height={16} />
          {dataOrderInfo?.data?.deleted === 0 &&
          dataOrderInfo?.data?.status === orderStatus.Wait_for_processing ? (
            <TouchableOpacity onPress={onCancel}>
              <AppBlock center pv={12} background={light.red_01} radius={12}>
                <AppText color={light.white_10} size={16} weight={'600'}>
                  {t(LanguageType.CancelOrder)}
                </AppText>
              </AppBlock>
            </TouchableOpacity>
          ) : null}
        </AppBlock>
      )}
    </ReactNativeModal>
  )
}

const Item = ({
  title,
  text,
  size,
  color,
  weight,
}: {
  title: string
  text: string
  size?: number
  color?: string
  weight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900'
    | undefined
}) => (
  <AppBlock row center space={'between'} pv={16} style={styles.item}>
    <AppText color={light.black_04} size={14}>
      {title}
    </AppText>
    <AppBlock width={10} />
    <AppText
      color={color ?? light.black_01}
      size={size ?? 14}
      weight={weight ?? '400'}
      numberOfLines={1}
      maxWidth={appSize(200)}
      ellipsizeMode={'head'}>
      {text}
    </AppText>
  </AppBlock>
)

export default ModalOrderDetail

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    marginTop: 0,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  item: {
    borderColor: light.black_06,
    borderBottomWidth: 1,
  },
  header: {
    alignItems: 'center',
    width: appSize(AppConstant.WIDTH_MARGIN_HORIZONTAL),
    paddingBottom: appSize(12),
  },
})
