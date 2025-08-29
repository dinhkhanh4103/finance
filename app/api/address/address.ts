import {useMutation} from '@tanstack/react-query'
import {post} from '@smileTech/api/AppNetworking'
import {APIResponseType} from '@smileTech/api/type'
import ApiUrl from 'app/api/ApiUrl'
import {paramCreateAddress, responseCreateAddress} from 'app/api/address/address.type'

export function useCreateAddress() {
  return useMutation({
    mutationFn: (params: paramCreateAddress): Promise<APIResponseType<responseCreateAddress>> =>
      post({
        url: ApiUrl.host + ApiUrl.createAddress,
        params,
      }),
  })
}
