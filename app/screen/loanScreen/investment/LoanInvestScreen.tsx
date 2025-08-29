import {StyleSheet} from 'react-native'
import React, {useState} from 'react'
import AppBlock from '@smileTech/elements/AppBlock'
import ItemLoanInvest from './topTab/components/ItemLoanInvest'
import AppConstant from '@smileTech/config/AppConstant'
import AppInputSearch from '@smileTech/elements/form/AppInputSearch'
import AppInfinite from '@smileTech/elements/api/AppInfinite'
import {get} from '@smileTech/api/AppNetworking'
import ApiUrl from 'app/api/ApiUrl'
import {APIResponseType, PagingResponse} from '@smileTech/api/type'
import {useSelector} from 'react-redux'
import {RootState} from 'app/redux/store'
import {FundTypeInvestor} from 'app/api/loan/loan.type'
import AppHeader from 'app/component/header/AppHeader'
import AppText from '@smileTech/elements/AppText'
import {LanguageType} from '@smileTech/languages/locales/type'
import {t} from 'i18next'

const LoanInvestScreen = () => {
  const user = useSelector((state: RootState) => state?.userInfoSlice?.userInfo)
  const [textSearch, setTextSearch] = useState('')
  const renderItem = ({item}: {item: FundTypeInvestor}) => <ItemLoanInvest item={item} />
  return (
    <AppBlock ph={12} flex background="#fff">
      <AppHeader title={t(LanguageType.Invest)} />
      <AppInputSearch value={textSearch} onChangeText={setTextSearch} />
      <AppText mv={12} size={16}>
        {t(LanguageType.InvestmentList)}
      </AppText>
      <AppInfinite
        renderItem={renderItem}
        queryKey={['search_loan']}
        fetchFunction={({pageParam = 1}): Promise<APIResponseType<PagingResponse<FundTypeInvestor[]>>> =>
          get({
            url: `${ApiUrl.host}${
              user?.role === 4 ? ApiUrl.fundsByInvestor : ApiUrl?.fundsByUser
            }?page_size=${AppConstant.LIST_SIZE}&page_index=${pageParam}`,
            params: {name: textSearch},
          })
        }
      />
    </AppBlock>
  )
}

export default LoanInvestScreen

const styles = StyleSheet.create({
  // columnList: {justifyContent: 'space-between'},
})
