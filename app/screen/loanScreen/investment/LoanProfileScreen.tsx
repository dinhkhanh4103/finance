import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import AppHeader from 'app/component/header/AppHeader'
import {FlatList, ScrollView, StyleSheet, TouchableOpacity} from 'react-native'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import AppButton from '@smileTech/elements/AppButton'
import {DatumPoint} from 'app/api/pointCredit/pointCredit.type'
import DataUtils from '@smileTech/utils/DataUtils'
import IconPointUp from 'assets/icon/IconPointUp'
import IconPointDown from 'assets/icon/IconPointDown'
import {useGetHistoryPoint} from 'app/api/pointCredit/pointCredit'
import EmptyData from 'app/component/animation/EmptyData'
import AppText from '@smileTech/elements/AppText'
import moment from 'moment'
import Colors from 'assets/colors/Colors'
import {appSize} from '@smileTech/config/AppConstant'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useRoute} from '@react-navigation/native'
import {useGetDetailFunds} from 'app/api/funds/listFunds'
import AppImage from '@smileTech/elements/AppImage'
import {_status} from './topTab/components/ItemLoanInvest'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'
export default function LoanProfileScreen() {
  const route = useRoute()
  const {id} = route.params
  const {bottom} = useSafeAreaInsets()
  const dataPoint = useGetHistoryPoint()
  const {data, isError, refetch} = useGetDetailFunds(id)
  const renderItem = ({item}: {item: DatumPoint}) => {
    const getIcon = () => {
      switch (DataUtils.xoaDau(item.pointChangeType.toLowerCase())) {
        case 'tang diem':
          return <IconPointUp width={42} />
        default:
          return <IconPointDown width={42} />
      }
    }
    return (
      <AppBlock style={styles.item} pv={12} row bottom>
        {getIcon()}
        <AppBlock flex ml={12}>
          <AppText size={16} weight={'500'}>
            {item.pointChangeType}
          </AppText>
          <AppText color={light.black_04} mt={8}>
            {moment(item.date).format('DD/MM/YYYY')}
          </AppText>
        </AppBlock>

        <AppText color={light.primary_1} size={18} weight={'600'}>
          {item.point_change}
        </AppText>
      </AppBlock>
    )
  }
  return (
    <AppBlock flex background={light.white} pb={bottom}>
      <AppHeader title={t(LanguageType.Profile)} />
      <ScrollView showsVerticalScrollIndicator={false} style={{marginBottom: appSize(16)}}>
        <AppBlock center>
          <AppImage source={DataUtils.getImageUrl(data?.data?.user?.avatar)} style={styles.wrapAvt} />
          <AppBlock
            mt={4}
            background={data?.data?.status === 0 ? light.notification : light.success}
            padding={6}
            radius={12}>
            <AppText color={light.white_10} weight="600">
              {data?.data?.loan_application && _status(data?.data?.loan_application?.status)}
            </AppText>
          </AppBlock>
        </AppBlock>
        <AppBlock ph={16} mt={10}>
          <AppTextInput
            value={data?.data?.loan_application?.borrower_information?.full_name}
            required
            editable={false}
            placeholder={t(LanguageType.FullName)}
            label={t(LanguageType.FullName)}
          />

          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.citizen_identification}
            required
            editable={false}
            label={t(LanguageType.NumberCCCD)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.name_company ?? 'Smiletech'}
            required
            editable={false}
            label={t(LanguageType.CompanyName)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={
              data?.data?.loan_application?.borrower_information?.name_company ??
              'Ngõ 40 Sơn La, Xuân Đỉnh, Bắc Từ Liêm, Hà nội'
            }
            required
            editable={false}
            label={t(LanguageType.CompanyAddress)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.average_income ?? '10.000.000 VNĐ'}
            required
            editable={false}
            label={t(LanguageType.AverageIncome)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.contact_person_name_1}
            required
            editable={false}
            label={t(LanguageType.ContactPerson) + ' 1'}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.contact_person_phone_number_1}
            required
            editable={false}
            label={t(LanguageType.PhoneNumber) + ' 1'}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.contact_person_name_2}
            required
            editable={false}
            label={t(LanguageType.ContactPerson) + ' 2'}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application?.borrower_information?.contact_person_phone_number_2}
            required
            editable={false}
            label={t(LanguageType.PhoneNumber) + ' 2'}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={
              DataUtils.formatCurrency(data?.data?.loan_application.loan_information.loan_amount + '') +
              ' VND'
            }
            required
            editable={false}
            label={t(LanguageType.spLevel)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={data?.data?.loan_application.loan_information.time_loan + ' ' + t(LanguageType.month)}
            required
            editable={false}
            label={t(LanguageType.Limit)}
          />

          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={
              DataUtils.formatCurrency(data?.data?.loan_application.loan_information.total_profit + '') +
              ' VND'
            }
            required
            editable={false}
            label={t(LanguageType.Profit)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={
              DataUtils.formatCurrency(data?.data?.loan_application.loan_information.total_payment + '') +
              ' VND'
            }
            required
            editable={false}
            label={t(LanguageType.AmountPayable)}
          />
          <AppTextInput
            containerStyle={{marginTop: appSize(12)}}
            value={
              DataUtils.formatCurrency(
                data?.data?.loan_application.loan_information.payment_per_period + '',
              ) + ' VND'
            }
            required
            editable={false}
            label={t(LanguageType.PaymentPer)}
          />
        </AppBlock>
        <AppText mh={16} mv={10}>
          {t(LanguageType.CaptureCCCDchip)}
        </AppText>
        <AppBlock row space="around" ph={16}>
          <AppBlock center>
            <AppText mb={8}>{t(LanguageType.FrontCCCD)}</AppText>
            <AppImage
              width={180}
              height={150}
              radius={10}
              source={DataUtils.getImageUrl(data?.data?.loan_application?.borrower_information?.front_photo)}
            />
          </AppBlock>
          <AppBlock center>
            <AppText mb={8}>{t(LanguageType.BackCCCD)}</AppText>
            <AppImage
              width={180}
              height={150}
              radius={10}
              source={DataUtils.getImageUrl(
                data?.data?.loan_application?.borrower_information?.back_side_photo,
              )}
            />
          </AppBlock>
        </AppBlock>
        <AppBlock ph={20} mt={16} flex>
          <AppBlock row space="between">
            <AppText>{t(LanguageType.HistoryPoint)}</AppText>
            <TouchableOpacity>
              <AppText>{t(LanguageType.seeMore)}</AppText>
            </TouchableOpacity>
          </AppBlock>
          <FlatList
            data={dataPoint.data?.data}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            ListEmptyComponent={<EmptyData />}
            scrollEnabled={false}
          />
        </AppBlock>
      </ScrollView>
      <AppBlock>
        {data?.data?.loan_application && data?.data?.loan_application?.status < 4 && (
          <AppBlock row ph={6}>
            <AppButton style={styles.button} background="gray" text="Từ chối" />
            <AppButton style={styles.button} background={Colors.primary} text="Duyệt" />
          </AppBlock>
        )}
      </AppBlock>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  wrapAvt: {
    borderWidth: 1,
    borderRadius: appSize(100),
    borderColor: light.inputBorder,
  },
  button: {
    flex: 1,
    marginHorizontal: 2,
  },
  list: {
    flexGrow: 1,
  },
  item: {
    borderBottomWidth: 1,
    borderColor: light.black_06,
    alignItems: 'flex-end',
  },
})
