import {useMutation, useQuery} from '@tanstack/react-query'
import {dele, get, post} from '@smileTech/api/AppNetworking'
import {APIResponseType} from '@smileTech/api/type'
import ApiUrl from 'app/api/ApiUrl'
import {
  paramCreateBorrowerInformation,
  paramCreateLoanInformation,
  responseCreateBorrowInformation,
  responseCreateLoanInformation,
  ResponseLoanDetail,
} from 'app/api/loan/loan.type'

export function useCreateLoanInformation() {
  return useMutation({
    mutationFn: (
      params: paramCreateLoanInformation,
    ): Promise<APIResponseType<responseCreateLoanInformation>> =>
      post({
        url: ApiUrl.host + ApiUrl.createLoanInformation,
        params,
      }),
  })
}

export function useCreateBorrowerInformation() {
  return useMutation({
    mutationFn: (
      params: paramCreateBorrowerInformation,
    ): Promise<APIResponseType<responseCreateBorrowInformation>> =>
      post({
        url: ApiUrl.host + ApiUrl.createBorrowerInformation,
        params,
      }),
  })
}

export const useGetLoanInfo = (id: number) =>
  useQuery({
    queryKey: ['getInfo-', id],
    queryFn: (): Promise<APIResponseType<ResponseLoanDetail>> =>
      get({
        url: ApiUrl.host + ApiUrl.detailLoan + id,
      }),
  })

export function useCancelLoan() {
  return useMutation({
    mutationFn: (id: number): Promise<APIResponseType> =>
      dele({
        url: ApiUrl.host + ApiUrl.cancelLoanInformation + id,
      }),
  })
}

export const useGetInterestRate = () =>
  useQuery({
    queryKey: ['getInterestRate-'],
    queryFn: (): Promise<APIResponseType<{interest_rate: number}>> =>
      get({
        url: ApiUrl.host + ApiUrl.getInterestRate,
      }),
  })
