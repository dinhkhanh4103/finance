// api.ts

import axios from 'axios'
import {AppThunk} from 'app/redux/store'
import DataLocal from '@smileTech/data/DataLocal'

import ApiUrl from '../ApiUrl'
import {
  setCurrentPageFunds,
  setListFunds,
  setListFundsPaging,
  setTotalPagesFunds,
} from 'app/redux/listFundsSlice'
import {useQuery} from '@tanstack/react-query'
import {get} from '@smileTech/api/AppNetworking'
import {RespDetail} from './listFunds.type'

export const getListFunds =
  (page_size: number, page_index: number): AppThunk =>
  async dispatch => {
    const response = await axios.get(
      `${ApiUrl.host}/funds/all-paging?page_size=${page_size}&page_index=${page_index}`,
      {
        headers: {
          Authorization: 'Bearer ' + DataLocal.token.accessToken, // Thay thế your_access_token_here bằng access token của bạn
        },
      },
    )

    const {data, current_page, total_pages} = response.data.data
    if (page_index === 1) {
      dispatch(setListFunds(data))
    } else {
      dispatch(setListFundsPaging(data))
    }

    dispatch(setCurrentPageFunds(current_page))
    dispatch(setTotalPagesFunds(total_pages))
  }

export const useGetDetailFunds = (id: number) =>
  useQuery({
    queryKey: ['useGetDetailFunds-', id],
    queryFn: (): Promise<RespDetail> =>
      get({
        url: ApiUrl.host + ApiUrl.detailsFunds + id,
      }),
  })
