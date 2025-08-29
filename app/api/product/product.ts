import {dele, get, post} from '@smileTech/api/AppNetworking'
import {useMutation, useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {
  ParamsCreateOrder,
  ParamsProduct,
  RespBanner,
  RespDetail,
  RespFirmCar,
  RespListLikeCar,
  ResponseOrderDetail,
  RespProduct,
} from './product.type'
import {APIResponseType} from '@smileTech/api/type'

export const useGetAllProduct = (params: ParamsProduct) =>
  useQuery({
    queryKey: ['getAllProduct-', params],
    queryFn: (): Promise<RespProduct> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllProduct,
        params,
      }),
  })

export const useGetAllFirm = (params: {type: number}) =>
  useQuery({
    queryKey: ['getAllFirm-', params],
    queryFn: (): Promise<RespFirmCar> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllFirm,
        params,
      }),
  })
export const useGetDetailProduct = (id: number) =>
  useQuery({
    queryKey: ['useGetDetailProduct-', id],
    queryFn: (): Promise<RespDetail> =>
      get({
        url: ApiUrl.host + ApiUrl.detailProduct + id,
      }),
  })

export function useLikeProduct() {
  return useMutation({
    mutationFn: (params: {product_id: number}) =>
      post({
        url: ApiUrl.host + ApiUrl.likeProduct,
        params,
      }),
  })
}
//create order
export function useCreateOrder() {
  return useMutation({
    mutationFn: (params: ParamsCreateOrder) =>
      post({
        url: ApiUrl.host + ApiUrl.createOrder,
        params,
      }),
  })
}
//banner
export const useGetAllBanner = () =>
  useQuery({
    queryKey: ['useGetAllBanner-'],
    queryFn: (): Promise<RespBanner> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllBanner,
      }),
  })

export type ParamsPaging = {page_index: number; page_size: number}
//Danh sách yêu thích
export const useGetAllListLike = (params: ParamsPaging = {page_index: 1, page_size: 20}) =>
  useQuery({
    queryKey: ['useGetAllListLike-', params],
    queryFn: (): Promise<RespListLikeCar> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllListLike,
        params,
      }),
  })

export const useCancelOrder = () =>
  useMutation({
    mutationFn: (id: number): Promise<APIResponseType> =>
      dele({
        url: ApiUrl.host + ApiUrl.cancelOrder + id,
      }),
  })

export const useGetOrderInfo = (id: number) =>
  useQuery({
    queryKey: ['useGetOrderInfo-', id],
    queryFn: (): Promise<APIResponseType<ResponseOrderDetail>> =>
      get({
        url: ApiUrl.host + ApiUrl.detailOrder + id,
      }),
  })
