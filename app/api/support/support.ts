import {useMutation, useQuery} from '@tanstack/react-query'

import {get, post} from '@smileTech/api/AppNetworking'
import {APIResponseType, PagingParams, PagingResponse} from '@smileTech/api/type'
import ApiUrl from 'app/api/ApiUrl'
import {
  ParamsSendRequest,
  ResponseDetailQuestion,
  ResponseListQuestion,
  ResponseListTopic,
} from 'app/api/support/support.type'

export const useGetAllQuestion = (params: PagingParams) =>
  useQuery({
    queryKey: ['getAllQuestion-', params],
    queryFn: (): Promise<APIResponseType<PagingResponse<ResponseListQuestion[]>>> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllQuestions,
        params,
      }),
  })

export const useGetDetailQuestion = (id: number) =>
  useQuery({
    queryKey: ['getDetailQuestion-', id],
    queryFn: (): Promise<APIResponseType<ResponseDetailQuestion>> =>
      get({
        url: ApiUrl.host + ApiUrl.getDetailQuestions + id,
      }),
  })

export const useGetAllTopic = () =>
  useQuery({
    queryKey: ['getAllTopic-'],
    queryFn: (): Promise<APIResponseType<ResponseListTopic[]>> =>
      get({
        url: ApiUrl.host + ApiUrl.getAllTopic,
      }),
  })

export const useLikeAnswer = () =>
  useMutation({
    mutationFn: (params: {answer_question_id: number}) =>
      post({
        url: ApiUrl.host + ApiUrl.likeAnswer,
        params,
      }),
  })

export const useDislikeAnswer = () =>
  useMutation({
    mutationFn: (params: {answer_question_id: number}) =>
      post({
        url: ApiUrl.host + ApiUrl.dislikeAnswer,
        params,
      }),
  })

export const useSendSupportRequest = () =>
  useMutation({
    mutationFn: (params: ParamsSendRequest) =>
      post({
        url: ApiUrl.host + ApiUrl.sendRequest,
        params,
      }),
  })
