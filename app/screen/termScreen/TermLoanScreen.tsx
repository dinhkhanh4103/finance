import React from 'react'
import {ScrollView, StyleSheet} from 'react-native'
import AppBlock from '@smileTech/elements/AppBlock'
import AppHeader from 'app/component/header/AppHeader'
import {useTranslation} from 'react-i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import AppConstant from '@smileTech/config/AppConstant'
import AppText from '@smileTech/elements/AppText'
import light from '@smileTech/theme/light'

const TermLoanScreen = () => {
  const {t} = useTranslation()
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.LoanTerms as never) as string} />
      <ScrollView>
        <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT}>
          <AppText color={light.black_01} justify>
            {
              'Công ty Tài chính TNHH MTV Ngân Hàng Việt Nam Thịnh Vượng – Lầu 2, Ree Tower, Số 09 Đoàn Văn Bơ, P.12, Quận 4, Tp.HCM (028 39 333 888 (07:00 – 19:00 thứ Hai đến Chủ Nhật và các ngày lễ) | dichvukhachhang@fecredit.com.vn https://fecredit.com.vn/ Theo quy định tại Điều 406 Bộ Luật Dân sự 2015 về Điều kiện giao dịch chung trong giao kết hợp đồng thì “Điều kiện giao dịch chung là những điều khoản ổn định do một bên công bố để áp dụng chung cho bên được đề nghị giao kết hợp đồng; nếu bên được đề nghị chấp nhận giao kết hợp đồng thì coi như chấp nhận các điều khoản này”. Bản Điều khoản Điều kiện Cho vay được Công ty Tài chính Ngân hàng Việt Nam Thịnh Vượng (VPB FC) công bố công khai tại website https://fecredit.com.vn/ để áp dụng chung cho các Bên Đề nghị vay vốn theo các sản phẩm cho vay tiêu dùng của VPB FC từng thời kỳ (như Sản phẩm cho vay cá nhân tiêu dùng – PL, Cho vay mua xe hai bánh – TW, Cho vay mua hàng gia dụng – TW…). Bản Điều khoản Điều kiện này là một phần không tách rời Hợp đồng tín dụng (Hợp đồng) được ký giữa VPB FC và Bên vay. Bằng việc ký xác nhận tại Hợp đồng tín dụng, Bên vay đồng ý tuân theo các quy định tại Bản Điều khoản Điều kiện này. \n1. Giải ngân khoản vay \n\n1.1 Đối với khoản vay cá nhân tiêu dùng (Personal Loan/PL), tùy thuộc vào đề nghị của Khách hàng tại Hợp đồng tín dụng, Bên vay sẽ nhận tiền giải ngân qua tài khoản của Bên vay mở tại Ngân hàng hoặc các phương tiện thanh toán khác phù hợp với quy định pháp luật, hoặc nhận tiền tại các Đối tác chi hộ của VPB FC hoặc theo thông báo của VPB FC từng thời kỳ. Bên vay có nghĩa vụ giữ gìn mã bảo mật (nếu có) được cung cấp bởi VPB FC để nhận khoản giải ngân. VPB FC được miễn trừ trách nhiệm trong trường hợp Bên vay để lộ mã bảo mật cho bất kỳ bên thứ ba nào vì bất kỳ lý do gì dẫn đến Bên vay không rút được tiền vay và/hoặc khoản vay bị chiếm đoạt bởi bên thứ ba. Các Đối tác chi hộ của VPB FC bao gồm VIETNAMPOST, VPBANK, hoặc các Đối tác khác hoặc không được thanh toán đầy đủ và/hoặc Bên'
            }
          </AppText>
        </AppBlock>
      </ScrollView>
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})

export default TermLoanScreen
