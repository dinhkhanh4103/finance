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
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {showMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'

const DetailLoanInvestScreen = () => {
  const [isDisable, setIsDisable] = useState(false)
  const {navigate, goBack} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  return (
    <AppBlock flex background="white">
      <AppHeader title={t(LanguageType.RequestDetails)} />
      <ScrollView contentContainerStyle={{paddingHorizontal: appSize(12)}}>
        <AppImage
          // source={DataUtils.getImageUrl(
          //   'https://bcp.cdnchinhphu.vn/334894974524682240/2023/11/8/9860-1631524028-tin-dung-16994312384591600231736.jpg',
          // )}
          source={require('../../../assets/image/mn2.png')}
          style={styles.imageCover}
        />
        <AppBlock mt={12} row center>
          <AppImage
            source={DataUtils.getImageUrl(
              'https://jobsgo.vn/media/img/employer/95234-200x200.jpg?v=1666255186',
            )}
            style={styles.userAvt}
          />
          <AppBlock ml={10}>
            <AppText size={16} bold>
              Công ty cổ phần Smiletech
            </AppText>
            <AppText mt={4}>Nhận hỗ trợ uy tín</AppText>
            <AppBlock row mt={6}>
              <AppButton
                text={t(LanguageType.ViewProfile)}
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
          Nhận hỗ trợ siêu lời
        </AppText>
        <AppText mt={10} size={14}>
          {t(LanguageType.time)}: 24/05/2024 - 24/06/2024
        </AppText>
        <AppText style={styles.text}>{t(LanguageType.Limit)}: 6 tháng</AppText>
        <AppText style={styles.text}>
          {t(LanguageType.spLevel)}:{' '}
          <AppText bold size={14} primary>
            {moneyFormat(1000000000)}
          </AppText>
        </AppText>
        <AppText style={styles.text}>
          {t(LanguageType.Describe)}: Tôi là [Tên], đại diện cho [Tên Ngân hàng/Tổ chức tài chính]. Tôi rất
          vui được liên hệ với Quý khách hôm nay. Qua tìm hiểu, tôi được biết Quý khách đang có nhu cầu nhận
          hỗ trợ vốn để [Mục đích nhận hỗ trợ vốn, ví dụ: mở rộng sản xuất, kinh doanh, xây dựng cơ sở mới,
          v.v.]. Chúng tôi rất sẵn lòng hỗ trợ Quý khách về mặt tài chính. [Tên Ngân hàng/Tổ chức tài chính]
          chúng tôi có nhiều gói hỗ trợ phù hợp với nhu cầu của Quý khách, với các ưu đãi và điều kiện nhận hỗ
          trợ cạnh tranh trên thị trường, cụ thể như sau: Số tiền nhận: Từ [Số tiền tối thiểu] đến [Số tiền
          tối đa] Thời hạn: Từ [Thời hạn tối thiểu] đến [Thời hạn tối đa] Lãi suất ưu đãi: [Lãi suất]% Các ưu
          đãi khác: [Liệt kê các ưu đãi khác nếu có] Chúng tôi tin rằng với những ưu đãi này, Quý khách sẽ hài
          lòng với các dịch vụ hỗ trợ của [Tên Ngân hàng/Tổ chức tài chính] chúng tôi. Nếu Quý khách quan tâm,
          xin vui lòng liên hệ với tôi theo thông tin dưới đây để được tư vấn và hỗ trợ chi tiết hơn. Xin vui
          lòng liên hệ với tôi theo thông tin dưới đây để được tư vấn và hỗ trợ chi tiết hơn. Rất mong được
          phục vụ Quý khách.
        </AppText>
      </ScrollView>
      <AppButton
        disabled={isDisable}
        text={t(LanguageType.SubmitRequest)}
        primary
        mb={AppConstant.IS_IOS ? 30 : 10}
        onPress={() => {
          showMessageSuccess(t(LanguageType.SubmitRequestSuc))
          setIsDisable(true)
        }}
        mt={10}
      />
    </AppBlock>
  )
}

export default DetailLoanInvestScreen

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
