import React from 'react'
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useTranslation} from 'react-i18next'
import {MotiView} from 'moti'

import {useGetLoanInfo} from 'app/api/loan/loan'
import HandleLoading from 'app/component/modal/HandleLoading'
import {FormReceivingMoneyType, LoanPurposeType, LoanType} from 'app/screen/loanScreen/loan.type'
import {loanStatus, loanStatusColor} from 'app/type'
import IconModal from 'assets/icon/IconModal'

import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import DateUtils from '@smileTech/utils/DateUtils'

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
}
const ModalLoanDetail = ({id, isVisible, onClose, onCancel}: Props) => {
  const {t} = useTranslation()
  const {bottom} = useSafeAreaInsets()
  const {data: dataLoanInfo, isLoading} = useGetLoanInfo(id)
  let textStatus: string
  let colorStatus: string

  if (dataLoanInfo?.data?.deleted === 1) {
    textStatus = t(LanguageType.Canceled)
    colorStatus = loanStatusColor.Canceled
  } else {
    switch (dataLoanInfo?.data?.status) {
      case loanStatus.Wait_for_approval:
        textStatus = t(LanguageType.WaitForApproval)
        colorStatus = loanStatusColor.Wait_for_approval
        break
      case loanStatus.Approving:
        textStatus = t(LanguageType.Approving)
        colorStatus = loanStatusColor.Approving
        break
      case loanStatus.Canceled:
        textStatus = t(LanguageType.Canceled)
        colorStatus = loanStatusColor.Canceled
        break
      case loanStatus.Disbursed:
        textStatus = t(LanguageType.Disbursed)
        colorStatus = loanStatusColor.Disbursed
        break
      case loanStatus.Paying:
        textStatus = t(LanguageType.Paying)
        colorStatus = loanStatusColor.Paying
        break
      case loanStatus.Completed:
        textStatus = t(LanguageType.Completed)
        colorStatus = loanStatusColor.Completed
        break
      default:
        textStatus = t(LanguageType.WaitForApproval)
        colorStatus = loanStatusColor.Wait_for_approval
        break
    }
  }
  const data: ItemProps[] = [
    {title: t(LanguageType.LoanCode) as string, text: dataLoanInfo?.data?.code_transaction || ''},
    {
      title: t(LanguageType.Borrower) as string,
      text: dataLoanInfo?.data?.borrower_information.full_name || '',
    },
    {
      title: t(LanguageType.LoanForm) as string,
      text:
        dataLoanInfo?.data?.borrower_information.type === LoanType.Online
          ? t(LanguageType.OnlineLoan)
          : t(LanguageType.QuickLoan),
    },
    {
      title: t(LanguageType.ReceiveForm) as string,
      text:
        dataLoanInfo?.data?.borrower_information.form_receiving_money === FormReceivingMoneyType.Online
          ? 'Online'
          : t(LanguageType.Cash),
    },
    {
      title: t(LanguageType.LoanTime) as string,
      text: DateUtils.formatDate('DD/MM/YYYY HH:mm', dataLoanInfo?.data?.application_date),
    },
    {
      title: t(LanguageType.Loan) as string,
      text: DataUtils.formatMoney(dataLoanInfo?.data?.loan_information.loan_amount, ' VNĐ'),
      size: 16,
      color: light.primary_3,
      weight: '600',
    },
    {
      title: t(LanguageType.RecurringPayment) as string,
      text: DataUtils.formatMoney(dataLoanInfo?.data?.loan_information.payment_per_period, ' VNĐ'),
    },
    {
      title: t(LanguageType.Duration) as string,
      text: `${dataLoanInfo?.data?.loan_information.time_loan} ${t(LanguageType.Month)}`,
    },
    {
      title: t(LanguageType.Purpose) as string,
      text:
        dataLoanInfo?.data?.borrower_information.loan_purpose === LoanPurposeType.BuyCar
          ? t(LanguageType.BuyCar)
          : t(LanguageType.CustomerLoan),
    },
    {
      title: t(LanguageType.Status) as string,
      text: textStatus,
      size: 16,
      color: colorStatus,
      weight: '500',
    },
  ]

  const renderItem = ({item, index}: {item: ItemProps; index: number}) => (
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

  // const onOpenLink = async () => {
  //   const link =  ''
  //   Linking.canOpenURL(link)
  //     .then(supported => {
  //       if (supported) {
  //         console.log('cos the mow ; ', link)
  //
  //         Linking.openURL(link)
  //       } else {
  //         console.log('khong the mow ; ', link)
  //
  //         showFlashMessageError(`Không thể mở liên kết: ${link}`)
  //       }
  //     })
  //     .catch(error => {
  //       console.error(error)
  //     })
  // }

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

          {/*<TouchableOpacity onPress={onOpenLink}>*/}
          {/*  <AppBlock style={styles.buttonDownload}>*/}
          {/*    <IconDownloan width={24} />*/}
          {/*    <AppText color={light.primary_1} size={15} ml={8}>*/}
          {/*      {t(LanguageType.Download)}*/}
          {/*    </AppText>*/}
          {/*  </AppBlock>*/}
          {/*</TouchableOpacity>*/}
          {dataLoanInfo?.data?.deleted === 0 &&
          (dataLoanInfo?.data?.status === loanStatus.Wait_for_approval ||
            dataLoanInfo?.data?.status === 0) ? (
            <TouchableOpacity onPress={onCancel}>
              <AppBlock center pv={12} background={light.red_01} radius={12}>
                <AppText color={light.white_10} size={16} weight={'600'}>
                  {t(LanguageType.CancelLoan)}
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
  <AppBlock row space={'between'} pv={16} style={styles.item} center>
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

export default ModalLoanDetail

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
  // buttonDownload: {
  //   borderWidth: 1,
  //   borderColor: light.primary_1,
  //   borderRadius: appSize(12),
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   paddingHorizontal: appSize(16),
  //   paddingVertical: appSize(12),
  //   marginBottom: appSize(16),
  // },
})
