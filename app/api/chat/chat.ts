import {dele, get, post, put} from '@smileTech/api/AppNetworking'
import {useMutation, useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {ParamsMess, RespInfoChat, RespListMess, paramType} from './chat.typs'

export function useCreateChat() {
  return useMutation({
    mutationFn: (params: paramType) =>
      post({
        url: ApiUrl.host + ApiUrl.createChat,
        params,
      }),
  })
}
export function useRemoveChat() {
  return useMutation({
    mutationFn: (param: {id: number}) =>
      dele({
        url: ApiUrl.host + ApiUrl.remove + param.id,
      }),
  })
}

export function useToggleNotificationChat() {
  return useMutation({
    mutationFn: (param: {id: number}) =>
      put({
        url: ApiUrl.host + ApiUrl.toggleNotificationChat + param.id,
      }),
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useGetMessInRoom = (params: ParamsMess | any) =>
  useQuery({
    queryKey: ['useGetMessInRoom-', params],
    // todo: cái này bị lỗi long đang check lại
    queryFn: (): Promise<RespListMess> =>
      get({
        url: ApiUrl.host + ApiUrl.getMessInRoom,
        params,
      }),
    staleTime: 6000,
  })

export const useGetInfoChat = (id: number) =>
  useQuery({
    queryKey: ['useGetInfoChat-'],
    queryFn: (): Promise<RespInfoChat> =>
      get({
        url: ApiUrl.host + ApiUrl.getInfoChat + id,
      }),
  })
