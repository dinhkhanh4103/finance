import {dele, get, post, put} from '@smileTech/api/AppNetworking'
import {useMutation, useQuery} from '@tanstack/react-query'
import ApiUrl from '../ApiUrl'
import {
  ResAllAdress,
  RespGetInfo,
  paramAddInfo,
  paramChangePassword,
  paramRegisterType,
  paramsApple,
  paramsGG,
  refreshToken,
  paramsAuthenticateAccount,
  paramDelete,
} from './auth.type'

export function useRegister() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.register,
        params,
      }),
  })
}
export function useCheckOTP() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.checkOTP,
        params,
      }),
  })
}
export function useDelete() {
  return useMutation({
    mutationFn: (params: paramDelete) =>
      dele({
        url: ApiUrl.host + ApiUrl.delete,
        params,
      }),
  })
}
export function useVerifyOTPLogin() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.verifyOTPLogin,
        params,
      }),
  })
}
export function useGetOTP() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.getOTP,
        params,
      }),
  })
}
export function useForgetPassword() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.forgetPassword,
        params,
      }),
  })
}
export function useUpdateUser() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      put({
        url: ApiUrl.host + ApiUrl.updateUser + params.id,
        params,
      }),
  })
}
export function useAddInfo() {
  return useMutation({
    mutationFn: (params: paramAddInfo) =>
      put({
        url: ApiUrl.host + ApiUrl.addInfo + params.id,
        params,
      }),
  })
}
export function useLogin() {
  return useMutation({
    mutationFn: (params: paramRegisterType) =>
      post({
        url: ApiUrl.host + ApiUrl.login,
        params,
      }),
  })
}

export const useGetInfo = (id: number) =>
  useQuery({
    queryKey: ['getInfo-'],
    queryFn: (): Promise<RespGetInfo> =>
      get({
        url: ApiUrl.host + ApiUrl.updateUser + id,
      }),
  })
export function useGetMyInfo() {
  return useQuery({
    queryKey: ['getMyInfo-'],
    queryFn: (): Promise<RespGetInfo> =>
      get({
        url: ApiUrl.host + ApiUrl.getMyProfile,
      }),
  })
}
export const useLoginGG = () =>
  useMutation({
    mutationFn: (params: paramsGG) =>
      post({
        url: ApiUrl.host + ApiUrl.loginGG,
        params,
      }),
  })
export const useLoginApple = () =>
  useMutation({
    mutationFn: (params: paramsApple) =>
      post({
        url: ApiUrl.host + ApiUrl.loginApple,
        params,
      }),
  })

export const useRefreshToken = () =>
  useMutation({
    mutationFn: (params: refreshToken) =>
      post({
        url: ApiUrl.host + ApiUrl.refreshToken,
        params,
      }),
  })
export const useChangePassword = () =>
  useMutation({
    mutationFn: (params: paramChangePassword) =>
      post({
        url: ApiUrl.host + ApiUrl.changePassword,
        params,
      }),
  })
export const useDestroyDevice = () =>
  useMutation({
    mutationFn: (params: {id: number}) =>
      dele({
        url: ApiUrl.host + ApiUrl.destroy + params.id,
      }),
  })

//lấy tất cả thành phố

export const useGetAllCity = () =>
  useQuery({
    queryKey: ['getListCity-'],
    queryFn: (): Promise<ResAllAdress> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllCity,
      }),
  })
export const useGetDistrict = (params: {province_id: number | string}) =>
  useQuery({
    queryKey: ['getDistrict-', params],
    queryFn: (): Promise<ResAllAdress> =>
      get({
        url: ApiUrl.host + ApiUrl.getDistrict,
        params,
      }),
  })
export const useGetWard = (params: {district_id: number | string}) =>
  useQuery({
    queryKey: ['getWard-', params],
    queryFn: (): Promise<ResAllAdress> =>
      get({
        url: ApiUrl.host + ApiUrl.getWards,
        params,
      }),
  })

//lấy 63 tỉnh thành:
export const useGetLocal = () =>
  useQuery({
    queryKey: ['useGetLocal-'],
    queryFn: (): Promise<ResAllAdress> =>
      get({
        url: ApiUrl.host + ApiUrl.getLocal,
      }),
  })

export function useAuthenticateAccount() {
  return useMutation({
    mutationFn: (params: paramsAuthenticateAccount) =>
      put({
        url: ApiUrl.host + ApiUrl.authenticate,
        params,
      }),
  })
}
