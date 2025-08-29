import React from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppConstant from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

const TermConditionScreen = () => {
  const {t} = useTranslation()
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.TermsAndConditions as never) as string} />
      <ScrollView>
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppText size={15} mb={20}>
            Điều khoản sử dụng dịch vụ của BankCS
          </AppText>
          <AppText color={light.black_01} justify>
            Phạm vi áp dụng của Chính sách là tất cả các đối tượng sử dụng (sau đây gọi tắt là “Người dùng”),
            ứng dụng BankCS - Tài Chính Thông Minh (sau đây gọi tắt là “Ứng dụng di động”), website
            https://bankcs.com.vn/ (sau đây gọi tắt là “Website”), không giới hạn ở các hình thức đăng ký sử
            dụng dịch vụ của BC, đăng ký thông tin và đăng ký tài khoản.Chính sách bảo mật được xây dựng nhằm
            cho bạn biết được BC sẽ/có thể thu thập, sử dụng, tiết lộ, bảo mật và/hoặc xử lý dữ liệu mà bạn đã
            cung cấp cho BC như thế nào, và chính sách này được xây dựng dựa trên quy định pháp luật Việt Nam
            liên quan đến bảo mật dữ liệu cá nhân.Bằng cách chọn xác nhận vào tiêu mục “Đồng ý điều khoản
            trong Chính Sách Bảo Mật” khi đăng ký sử dụng, đăng ký thông tin, đăng ký tài khoản trên Ứng dụng
            di động và/hoặc Website của BC, bạn thừa nhận rằng đồng ý toàn bộ các điều khoản và điều kiện quy
            định tại Chính Sách Bảo Mật này và cho phép BC thu thập, sử dụng, tiết lộ và/hoặc xử lý dữ liệu cá
            nhân của bạn như mô tả trong đây. Trong trường hợp từ chối Chính Sách Bảo Mật, bạn có thể không
            tải xuống, không đăng ký vào Ứng dụng di động, hoặc không sử dụng các dịch vụ được cung cấp qua
            Website của BC.Vui lòng đọc kỹ Chính Sách Bảo Mật này trước khi gửi/cung cấp bất kỳ thông tin nào
            cho BC hoặc khi được BC yêu cầu.
          </AppText>
        </AppBlock>
      </ScrollView>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
})

export default TermConditionScreen
