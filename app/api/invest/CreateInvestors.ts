import {get, post, put} from '@smileTech/api/AppNetworking'
import {APIResponseType} from '@smileTech/api/type'
import {useMutation, useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {paramCreateInVestor, responseCreateInVesTor} from './inVesTor.type'

export function useCreateInvestor() {
  return useMutation({
    mutationFn: (params: paramCreateInVestor): Promise<APIResponseType<responseCreateInVesTor>> =>
      post({
        url: ApiUrl.host + ApiUrl.createInvestors,
        params,
      }),
  })
}

export const useGetInvestors = () =>
  useQuery({
    queryKey: ['getInvestors'],
    queryFn: (): Promise<APIResponseType<responseCreateInVesTor>> =>
      get({
        url: ApiUrl.host + ApiUrl.getInvenstors,
      }),
  })

export function useUpdateInvestor(id: number) {
  return useMutation({
    mutationFn: (params: paramCreateInVestor) =>
      put({
        url: ApiUrl.host + ApiUrl.updateInvestors + id,
        params,
      }),
  })
}
