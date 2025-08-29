// api.ts

import axios from 'axios'
import {AppThunk} from 'app/redux/store'
import DataLocal from '@smileTech/data/DataLocal'
import {
  setCurrentPageNoti,
  setListNoti,
  setListNotiPaging,
  setTotalPagesNoti,
  setTotalUnRead,
} from 'app/redux/listNotificationSlice'
import ApiUrl from '../ApiUrl'
import {enumNotification} from 'app/type'
import {useMutation} from '@tanstack/react-query'
import {put} from '@smileTech/api/AppNetworking'

export const getListNotification =
  (page_size: number, page_index: number, status: enumNotification[]): AppThunk =>
  async dispatch => {
    const queryStatus = status === undefined || status === null ? '' : status.join(',')
    console.log('queryStatus', queryStatus)

    const response = await axios.get(
      `${ApiUrl.host}/noti/my/notifications?page_size=${page_size}&page_index=${page_index}&types=${queryStatus}`,
      {
        headers: {
          Authorization: 'Bearer ' + DataLocal.token.accessToken, // Thay thế your_access_token_here bằng access token của bạn
        },
      },
    )

    const {data, current_page, total_pages, total_noti_unread} = response.data.data
    if (page_index === 1) {
      dispatch(setListNoti(data))
    } else {
      dispatch(setListNotiPaging(data))
    }

    dispatch(setCurrentPageNoti(current_page))
    dispatch(setTotalPagesNoti(total_pages))
    dispatch(setTotalUnRead(total_noti_unread))
  }

export function useReadAll() {
  return useMutation({
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    mutationFn: (param: {id: number}) =>
      put({
        url: ApiUrl.host + ApiUrl.readAll,
      }),
  })
}
export function useReadNotification() {
  return useMutation({
    mutationFn: (param: {id: number}) =>
      put({
        url: ApiUrl.host + ApiUrl.readNotification + param.id,
      }),
  })
}
