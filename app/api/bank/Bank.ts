import {useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {get} from '@smileTech/api/AppNetworking'
import {RespBankNearest, ResponseGetAllBank, typeParamBank} from './Bank.typs'
import {APIResponseType} from '@smileTech/api/type'

export const useGetNearestBank = (params: typeParamBank) =>
  useQuery({
    queryKey: ['useGetNearestBank-', params],
    queryFn: (): Promise<RespBankNearest> =>
      get({
        url: ApiUrl.host + ApiUrl.getNearestBank,
        params,
      }),
  })

export const useGetAllBankBranch = (params: typeParamBank) =>
  useQuery({
    queryKey: ['useGetAllBankBranch-', params],
    queryFn: (): Promise<RespBankNearest> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllBankBranch,
        params,
      }),
  })

export const useGetAllBank = () =>
  useQuery({
    queryKey: ['useGetAllBank-'],
    queryFn: (): Promise<APIResponseType<ResponseGetAllBank[]>> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllBank,
      }),
  })
