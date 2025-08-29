import {ScrollView, StyleSheet} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import AppText from '@smileTech/elements/AppText'
import AppConstant, {appSize} from '@smileTech/config/AppConstant'
import AppImage from '@smileTech/elements/AppImage'
import DataUtils from '@smileTech/utils/DataUtils'
import AppButton from '@smileTech/elements/AppButton'
import {moneyFormat} from '@smileTech/helpers/numberHelper'
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {showMessageSuccess} from '@smileTech/helpers/messageHelper'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import {dataRequestLoan} from './fakeData'
import {useGetDetailFunds} from 'app/api/funds/listFunds'

const DetailLoanScreen = () => {
  const [isDisable, setIsDisable] = useState(false)
  const {navigate, goBack} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const route = useRoute<RouteProp<ParamsRootNav, 'DetailLoanScreen'>>()
  const {id} = route.params

  const {data, isError, refetch} = useGetDetailFunds(34)

  const itemCurrent = dataRequestLoan.filter(item => item.id === id)[0]

  return (
    <AppBlock flex background="white">
      <AppHeader title={t(LanguageType.RequestDetails)} />
      <ScrollView contentContainerStyle={{paddingHorizontal: appSize(12)}}>
        <AppImage source={DataUtils.getImageUrl(itemCurrent.image_url)} style={styles.imageCover} />
        <AppBlock mt={12} row center>
          <AppImage
            source={DataUtils.getImageUrl(
              'https://chothuestudio.com/wp-content/uploads/2024/05/tao-dang-chup-anh-o-bien-31.jpeg',
            )}
            style={styles.userAvt}
          />
          <AppBlock ml={10}>
            <AppText size={16} bold>
              {data?.data?.loan_application?.borrower_information?.full_name}
            </AppText>
            {/* <AppText mt={4}>Chiến thần money</AppText> */}
            <AppBlock row mt={6}>
              <AppButton
                text={t(LanguageType.CheckProfile)}
                primary
                height={30}
                width={120}
                radius={6}
                mr={10}
                onPress={() => navigate('LoanProfileScreen', {id: 34})}
              />
              <AppButton
                text="Block"
                primary
                height={30}
                width={120}
                radius={6}
                onPress={() => {
                  showMessageSuccess(t(LanguageType.Blocked))
                  goBack()
                }}
              />
            </AppBlock>
          </AppBlock>
        </AppBlock>
        <AppText size={16} bold mt={10}>
          {itemCurrent.name}
        </AppText>
        <AppText mt={10} size={14}>
          {t(LanguageType.time)}: {itemCurrent.time} - 30/12/2025
        </AppText>
        <AppText style={styles.text}>
          {t(LanguageType.Limit)}: {itemCurrent.level} tháng
        </AppText>
        <AppText style={styles.text}>
          {t(LanguageType.spLevel)}:{' '}
          <AppText bold size={14} primary>
            {moneyFormat(itemCurrent.loan_level)}
          </AppText>
        </AppText>
        <AppText style={styles.text}>
          {t(LanguageType.Describe)}: Tôi xin cam kết sẽ sử dụng khoản hỗ trợ đúng mục đích và hoàn trả đúng
          hạn theo thỏa thuận. Tôi sẵn sàng cung cấp đầy đủ các giấy tờ cần thiết để xem xét và chấp thuận
          khoản hỗ trợ. Rất mong nhận được sự hỗ trợ và chấp thuận của SmileTech. Xin chân thành cảm ơn. Trân
          trọng, Đức ẩn danh
        </AppText>
      </ScrollView>
      <AppButton
        disabled={isDisable}
        onPress={() => {
          showMessageSuccess(t(LanguageType.GreetingsSent))
          setIsDisable(true)
        }}
        text={t(LanguageType.requestSupport)}
        primary
        mb={AppConstant.IS_IOS ? 30 : 10}
      />
    </AppBlock>
  )
}

export default DetailLoanScreen

const styles = StyleSheet.create({
  imageCover: {
    height: appSize(200),
    width: '100%',
    borderRadius: appSize(10),
  },
  text: {
    fontSize: 14,
    marginTop: appSize(6),
  },
  userAvt: {
    height: appSize(60),
    width: appSize(60),
    borderRadius: appSize(50),
  },
})
