import {get} from '@smileTech/api/AppNetworking'
import {useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {RespCredit, RespHistoryPoint} from './pointCredit.type'
export const useGetMyPoint = () =>
  useQuery({
    queryKey: ['useGetMyPoint-'],
    queryFn: (): Promise<RespCredit> =>
      get({
        url: ApiUrl.host + ApiUrl.getMyPoint,
      }),
  })

export const useGetHistoryPoint = () =>
  useQuery({
    queryKey: ['useGetHistoryPoint-'],
    queryFn: (): Promise<RespHistoryPoint> =>
      get({
        url: ApiUrl.host + ApiUrl.getHistoryPoint,
      }),
  })
