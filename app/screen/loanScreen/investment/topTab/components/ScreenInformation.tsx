import {StyleSheet} from 'react-native'
import React from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import AppButton from '@smileTech/elements/AppButton'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import DateUtils from '@smileTech/utils/DateUtils'
import {appSize} from '@smileTech/config/AppConstant'
type ScreenInformation = {
  idTap: number
  onPress: () => void
}

export default function ScreenInformation({idTap, onPress}: ScreenInformation) {
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  return (
    <KeyboardAwareScrollView showsVerticalScrollIndicator={false} style={{backgroundColor: 'white'}}>
      <AppBlock>
        <AppTextInput
          value={userInfo.full_name}
          required
          editable={false}
          placeholder={'Tên đăng nhập'}
          label="Tên đăng nhập"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          editable={false}
          value={userInfo.email}
          style={styles.margin}
          required
          placeholder={'Email'}
          label="Email"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          editable={false}
          value={userInfo.phone}
          required
          placeholder={'Điện thoại'}
          label="Điện thoại"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Social profile'}
          label="Social profile"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          editable={false}
          value={userInfo?.address_detail_2.detail}
          required
          placeholder={'Địa chỉ'}
          label="Địa chỉ"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          editable={false}
          value={userInfo.code_infor}
          style={styles.margin}
          required
          placeholder={'CCCD/CMTND'}
          label="CCCD/CMTND"
        />
        {idTap === 1 && <AppTextInput required placeholder={'Người đại diện'} label="Người đại diện" />}
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'TaxiId'}
          label="TaxiId"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Thông tin đơn vị'}
          label="Thông tin đơn vị"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          editable={false}
          value={DateUtils.formatDate('DD-MM-YYYY', userInfo?.created_date)}
          style={styles.margin}
          required
          placeholder={'Ngày gia nhập'}
          label="Ngày gia nhập"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Ví điểm'}
          label="Ví điểm"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Tài khoản liên kết'}
          label="Tài khoản liên kết"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Điểm tín dụng'}
          label="Điểm tín dụng"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Dự ám'}
          label="Dự ám"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Hạng thành viên'}
          label="Hạng thành viên"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Khẩu vị đầu tư'}
          label="Khẩu vị đầu tư"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Ngành nghề lĩnh vực'}
          label="Ngành nghề lĩnh vực"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Hạng mức đầu tư'}
          label="Hạng mức đầu tư"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Người giới thiệu'}
          label="Người giới thiệu"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Hạng tín nhiệm'}
          label="Hạng tín nhiệm"
        />
        <AppTextInput containerStyle={{marginTop: appSize(12)}} required placeholder={'EKYC'} label="EKYC" />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Barcode'}
          label="Barcode"
        />
        <AppTextInput containerStyle={{marginTop: appSize(12)}} required placeholder={'QR'} label="QR" />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          style={styles.margin}
          required
          placeholder={'Người check'}
          label="Người check"
        />
        <AppTextInput
          containerStyle={{marginTop: appSize(12)}}
          required
          placeholder={'Tình trạng'}
          label="Tình trạng"
        />
      </AppBlock>
      <AppButton style={styles.margin} text="Xác nhận" background="orange" onPress={onPress} />
    </KeyboardAwareScrollView>
  )
}
const styles = StyleSheet.create({margin: {marginTop: 10}})
