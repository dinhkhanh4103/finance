import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import light from '@smileTech/theme/light'
import AppHeader from 'app/component/header/AppHeader'
import IconUserBold from 'assets/icon/IconUserBold'
import {StyleSheet} from 'react-native'
import AppTextInput from '@smileTech/elements/form/AppTextInput'
import AppButton from '@smileTech/elements/AppButton'

import {useGetHistoryPoint} from 'app/api/pointCredit/pointCredit'

import Colors from 'assets/colors/Colors'
import {appSize} from '@smileTech/config/AppConstant'
import {useCreateInvestor, useGetInvestors, useUpdateInvestor} from 'app/api/invest/CreateInvestors'
import {paramCreateInVestor} from 'app/api/invest/inVesTor.type'
import DataUtils from '@smileTech/utils/DataUtils'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {t} from 'i18next'
import {LanguageType} from '@smileTech/languages/locales/type'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {ParamsRootNav} from 'app/navigation/params'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
export default function LoanProfileScreen() {
  const {data, isError, refetch} = useGetHistoryPoint()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)
  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()
  const {mutate: createInVestOr, isLoading} = useCreateInvestor()
  const dataInvest = useGetInvestors()
  const investor = dataInvest.data?.data 
  const {mutate: updateInvestor} = useUpdateInvestor(Number(dataInvest.data?.data?.id))

  const [phone, setPhone] = useState(userInfo.phone)
  const [addressCompany, setAddressCompany] = useState(investor ? investor.address_company.toString() : '')
  const [company, setCompany] = useState(investor ? investor.name_company.toString() : '')
  const [identification, setIdentificationy] = useState(
    investor ? investor.citizen_identification.toString() : '',
  )

  const onSubmit = (param?: paramCreateInVestor) => {
    const body: paramCreateInVestor = {
      full_name: userInfo.full_name,
      phone: userInfo.phone,
      address_company: addressCompany,
      name_company: company,
      citizen_identification: Number(identification),
    }
    createInVestOr(body, {
      onSuccess(res) {
        if (DataUtils.successfully(res)) {
          showFlashMessageSuccess(t(LanguageType.SuccessfulLoan))
        } else {
          showFlashMessageError(res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }

  const onUpdate = () => {
    const body: paramCreateInVestor = {
      full_name: userInfo.full_name,
      phone: userInfo.phone,
      address_company: addressCompany,
      name_company: company,
      citizen_identification: Number(identification),
    }

    updateInvestor(body, {
      onSuccess(res) {
        if (DataUtils.successfully(res)) {
          showFlashMessageSuccess('Thành công')
          navigate('ResultLoanScreen')
        } else {
          showFlashMessageError(res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }
  return (
    <KeyboardAwareScrollView style={{backgroundColor: light.white}}>
      <AppBlock flex background={light.white}>
        <AppHeader title="Tạo nhà đầu tư" />
        <AppBlock center>
          <AppBlock style={styles.wrapAvt} padding={20}>
            <IconUserBold stroke={light.black_04} width={60} />
          </AppBlock>
        </AppBlock>

        <AppBlock ph={16} mt={10}>
          <AppTextInput
            value={userInfo.full_name}
            required
            editable={false}
            placeholder={'Họ tên'}
            label="Họ tên"
          />
          <AppTextInput
            value={investor ? investor.citizen_identification.toString() : identification}
            onChangeText={setIdentificationy}
            required
            placeholder={'CCCD/CMTND'}
            label="CCCD/CMTND"
          />
          <AppTextInput
            value={investor ? investor.name_company.toString() : company}
            onChangeText={setCompany}
            required
            placeholder={'Nhập tên công ty'}
            label="Tên công ty"
          />
          <AppTextInput
            value={investor ? investor.address_company.toString() : addressCompany}
            onChangeText={setAddressCompany}
            required
            placeholder={'Nhập địa chỉ'}
            label="Địa chỉ công ty"
          />
          <AppTextInput
            value={phone}
            onChangeText={setPhone}
            placeholder={'Nhập số điện thoại'}
            label="Số điện thoại"
          />
        </AppBlock>
        <AppBlock row padding={10} style={{}}>
          {investor ? (
            <AppButton style={styles.button} background={Colors.primary} text="Sửa" onPress={onUpdate} />
          ) : (
            <AppButton style={styles.button} background={Colors.primary} text="Tạo" onPress={onSubmit} />
          )}
        </AppBlock>
      </AppBlock>
    </KeyboardAwareScrollView>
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
})
