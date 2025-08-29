import React, {useCallback, useEffect, useState} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {useTranslation} from 'react-i18next'
import {useSelector} from 'react-redux'
import {useNavigation} from '@react-navigation/native'
import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack'

import {useGetMyInfo} from 'app/api/auth/auth'
import {useCreateBorrowerInformation} from 'app/api/loan/loan'
import {paramCreateBorrowerInformation} from 'app/api/loan/loan.type'
import {useCreateOrder} from 'app/api/product/product'
import AppHeader from 'app/component/header/AppHeader'
import HandleLoading from 'app/component/modal/HandleLoading'
import {ParamsRootNav} from 'app/navigation/params'
import {RootState} from 'app/redux/store'
import LoanQuickTab1 from 'app/screen/loanScreen/tabs/LoanQuick.Tab1'
import LoanQuickTab2 from 'app/screen/loanScreen/tabs/LoanQuick.Tab2'
import LoanQuickTab3 from 'app/screen/loanScreen/tabs/LoanQuick.Tab3'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError, showFlashMessageSuccess} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'

const VerifyLoanQuickScreen = (props: StackScreenProps<ParamsRootNav, 'VerifyLoanQuickScreen'>) => {
  const {t} = useTranslation()
  const orderData = props.route.params?.orderData
  const {mutate: createBorrowerInformation, isLoading} = useCreateBorrowerInformation()
  const {userInfo} = useSelector((state: RootState) => state.userInfoSlice)

  const {navigate} = useNavigation<StackNavigationProp<ParamsRootNav>>()

  const {data: dataUserInfo, isLoading: isLoadingUserInfo} = useGetMyInfo()
  const {mutate: createOrder, isLoading: isLoadingOrder} = useCreateOrder()

  const [index, setIndex] = useState(0)
  const [borrowerInformation, setBorrowerInformation] = useState<paramCreateBorrowerInformation>({type: 2})

  const onTabChange = useCallback(
    (i: number, data?: paramCreateBorrowerInformation) => {
      if (i === 1) {
        setBorrowerInformation(prevState => ({
          ...prevState,
          ...data,
        }))
      }
      if (i === 3) {
        onSubmit(data)
        return
      }
      setIndex(i)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [borrowerInformation],
  )

  const onSubmit = (param?: paramCreateBorrowerInformation) => {
    const body: paramCreateBorrowerInformation = {
      ...param,
      front_photo: userInfo.front_photo,
      back_side_photo: userInfo.back_side_photo,
      full_name: userInfo.full_name,
      citizen_identification: userInfo.certificate_identify,
      issued_by: userInfo.issued_by,
      date_range: userInfo.date_range,
      address_id: dataUserInfo?.data?.address_id,
      loan_purpose: props.route.params?.loan_purpose,
      form_receiving_money: props.route.params?.form_receiving_money,
      ...borrowerInformation,
    }
    createBorrowerInformation(body, {
      onSuccess(res) {
        if (DataUtils.successfully(res)) {
          if (orderData) {
            onOrder(res.data?.data.loan_application_id || 0)
          } else {
            // showFlashMessageSuccess(t(LanguageType.succ))
            showFlashMessageSuccess('Gửi yêu cầu thành công')
            navigate('ResultLoanScreen')
          }
        } else {
          showFlashMessageError(res)
        }
      },
      onError(err) {
        showFlashMessageError(err)
      },
    })
  }

  const onOrder = (loan_id: number) => {
    if (orderData) {
      createOrder(
        {
          loan_application_id: loan_id,
          product_id: orderData?.product_id,
          bought_from: orderData?.bought_from,
          type: orderData?.type,
        },
        {
          onSuccess(res) {
            if (DataUtils.successfully(res)) {
              navigate('ResultLoanScreen')
            } else {
              showFlashMessageError(res)
            }
          },
          onError(err) {
            showFlashMessageError(err)
          },
        },
      )
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [routes, setRoutes] = useState<{key: string; title: string; onTabChange?: any; money?: string}[]>([
    {key: 'tab1', title: 'tab1'},
    {key: 'tab2', title: 'tab2'},
    {key: 'tab3', title: 'tab3'},
  ])

  const renderScene = SceneMap({
    tab1: LoanQuickTab1,
    tab2: LoanQuickTab2,
    tab3: LoanQuickTab3,
  })

  useEffect(() => {
    setRoutes([
      {key: 'tab1', title: 'tab1', onTabChange: onTabChange},
      {key: 'tab2', title: 'tab2', onTabChange: onTabChange},
      {key: 'tab3', title: 'tab3', onTabChange: onTabChange, money: props.route.params?.money},
    ])
  }, [onTabChange, props.route.params?.money])
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.QuickLoan as never) as string} />

      <AppBlock ph={AppConstant.APP_ALIGNMENT_DEFAULT} mb={12}>
        <AppText size={20} weight={'600'}>
          {t(LanguageType.CheckLoanConditions as never)}
        </AppText>

        <AppText color={light.black_02} mt={12}>{`${t(LanguageType.CompleteInfoStep as never)}:`}</AppText>
      </AppBlock>

      <TabView
        swipeEnabled={false}
        onIndexChange={setIndex}
        navigationState={{index, routes}}
        renderScene={renderScene}
        renderTabBar={() => <></>}
      />
      <HandleLoading isVisible={isLoading || isLoadingUserInfo || isLoadingOrder} />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
})

export default VerifyLoanQuickScreen
