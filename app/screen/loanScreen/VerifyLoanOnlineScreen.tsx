import React, {useCallback, useEffect, useState} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {useTranslation} from 'react-i18next'
import {StackScreenProps} from '@react-navigation/stack'

import {useCreateBorrowerInformation} from 'app/api/loan/loan'
import {paramCreateBorrowerInformation} from 'app/api/loan/loan.type'
import {useCreateOrder} from 'app/api/product/product'
import AppHeader from 'app/component/header/AppHeader'
import HandleLoading from 'app/component/modal/HandleLoading'
import {ParamsRootNav} from 'app/navigation/params'
import LoanOnlineTab1 from 'app/screen/loanScreen/tabs/LoanOnline.Tab1'
import LoanOnlineTab2 from 'app/screen/loanScreen/tabs/LoanOnline.Tab2'
import LoanOnlineTab3 from 'app/screen/loanScreen/tabs/LoanOnline.Tab3'
import LoanOnlineTab4 from 'app/screen/loanScreen/tabs/LoanOnline.Tab4'
import LoanOnlineTab5 from 'app/screen/loanScreen/tabs/LoanOnline.Tab5'
import LoanOnlineTab6 from 'app/screen/loanScreen/tabs/LoanOnline.Tab6'

import AppConstant from '@smileTech/config/AppConstant'
import AppBlock from '@smileTech/elements/AppBlock'
import AppText from '@smileTech/elements/AppText'
import {showFlashMessageError} from '@smileTech/helpers/messageHelper'
import {LanguageType} from '@smileTech/languages/locales/type'
import light from '@smileTech/theme/light'
import DataUtils from '@smileTech/utils/DataUtils'
import {ParamsCreateOrder} from 'app/api/product/product.type'

const VerifyLoanOnlineScreen = (props: StackScreenProps<ParamsRootNav, 'VerifyLoanOnlineScreen'>) => {
  const {route} = props
  const {params} = route
  const money = params?.money
  const orderData = params?.orderData
  const {t} = useTranslation()

  const {mutate: createBorrowerInformation, isLoading} = useCreateBorrowerInformation()
  const {mutate: createOrder, isLoading: isLoadingOrder} = useCreateOrder()

  const [index, setIndex] = useState(0)

  const [borrowerInformation, setBorrowerInformation] = useState<paramCreateBorrowerInformation>({
    address_company: '',
    address_id: 0,
    average_income: 0,
    career_id: 0,
    citizen_identification: '',
    contact_person_name_1: '',
    contact_person_name_2: '',
    contact_person_phone_number_1: '',
    contact_person_phone_number_2: '',
    form_receiving_money: 0,
    full_name: '',
    image_financial_documents: '',
    image_proof_of_residence: '',
    loan_purpose: 0,
    name_company: '',
    relationship_1: 0,
    relationship_2: 0,
    type: 1,
  })
  const onTabChange = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (i: number, data: any) => {
      if (i === 1) {
        setBorrowerInformation(prevState => ({
          ...prevState,
          ...{citizen_identification: data.CCCD, full_name: data.name},
        }))
      }
      if (i === 2) {
        setBorrowerInformation(prevState => ({
          ...prevState,
          ...{address_id: data.address_id},
        }))
      }
      if (i === 3 || i === 4 || i === 5) {
        setBorrowerInformation(prevState => ({
          ...prevState,
          ...data,
        }))
      }
      if (i === 6) {
        onSubmit(data)
        return
      }
      setIndex(i)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [borrowerInformation],
  )

  const onSubmit = useCallback(
    (param: paramCreateBorrowerInformation) => {
      const body = {...borrowerInformation, ...param}
      createBorrowerInformation(body, {
        onSuccess(res) {
          if (DataUtils.successfully(res)) {
            if (orderData) {
              onOrder(res.data?.data.loan_application_id || 0)
            } else {
              props.navigation.navigate('ResultLoanScreen')
            }
          } else {
            showFlashMessageError(res)
          }
        },
        onError(err) {
          showFlashMessageError(err)
        },
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [borrowerInformation, orderData],
  )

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
              props.navigation.navigate('ResultLoanScreen')
            }
          },
          onError(err) {
            showFlashMessageError(err)
          },
        },
      )
    }
  }

  const [routes, setRoutes] = useState<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    {key: string; title: string; onTabChange?: any; money?: string; orderData?: ParamsCreateOrder}[]
  >([
    {key: 'tab1', title: 'tab1'},
    {key: 'tab2', title: 'tab2'},
    {key: 'tab3', title: 'tab3'},
    {key: 'tab4', title: 'tab4'},
    {key: 'tab5', title: 'tab5'},
    {key: 'tab6', title: 'tab6'},
  ])

  const renderScene = SceneMap({
    tab1: LoanOnlineTab1,
    tab2: LoanOnlineTab2,
    tab3: LoanOnlineTab3,
    tab4: LoanOnlineTab4,
    tab5: LoanOnlineTab5,
    tab6: LoanOnlineTab6,
  })

  useEffect(() => {
    setRoutes([
      {key: 'tab1', title: 'tab1', onTabChange: onTabChange},
      {key: 'tab2', title: 'tab2', onTabChange: onTabChange},
      {key: 'tab3', title: 'tab3', onTabChange: onTabChange},
      {key: 'tab4', title: 'tab4', onTabChange: onTabChange},
      {key: 'tab5', title: 'tab5', onTabChange: onTabChange, orderData},
      {key: 'tab6', title: 'tab6', onTabChange: onTabChange, money},
    ])
  }, [money, onTabChange, orderData])
  return (
    <AppBlock style={styles.container}>
      <AppHeader title={t(LanguageType.OnlineLoan as never) as string} />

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
        lazy
      />
      <HandleLoading isVisible={isLoading || isLoadingOrder} />
    </AppBlock>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: light.white,
  },
})

export default VerifyLoanOnlineScreen
