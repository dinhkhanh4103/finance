import {QueryKey, QueryFunction, UseQueryOptions, UseQueryResult, useQuery} from '@tanstack/react-query'
import {Alert} from 'react-native'
// import {
//   QueryFunction,
//   QueryKey,
//   useQuery,
//   UseQueryOptions,
//   UseQueryResult,
// } from 'react-query';

// import { QueryFunction, QueryKey } from '../core/types';
// import { UseQueryOptions, UseQueryResult } from './types';
//export declare function useQuery<TQueryFnData = unknown, TError = unknown, TData = TQueryFnData, TQueryKey extends QueryKey = QueryKey>(queryKey: TQueryKey, options?: Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, 'queryKey'>): UseQueryResult<TData, TError>;
// export declare function useQuery<TQueryFnData = unknown, TError = unknown, TData = TQueryFnData, TQueryKey extends QueryKey = QueryKey>(queryKey: TQueryKey, queryFn: QueryFunction<TQueryFnData, TQueryKey>, options?: Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, 'queryKey' | 'queryFn'>): UseQueryResult<TData, TError>;

export function useAppQuery<
  TQueryFnData = unknown,
  TError = unknown,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TSilent = boolean | undefined,
>(
  queryKey: TQueryKey,
  queryFn: QueryFunction<TQueryFnData, TQueryKey>,
  options?: Omit<UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>, 'queryKey' | 'queryFn'>,
  isSilent?: TSilent,
): UseQueryResult<TData, TError> {
  const response = useQuery(queryKey, queryFn, options)
  const {isError, error} = response
  if (!isSilent && isError) {
    errorHandler(error)
  }
  return response
}

const errorHandler = (error: any) => {
  // const errorJson = error.toJSON();
  // consoleLog(errorJson, 'errorJson');

  // const {response, message} = errorJson;
  // consoleLog(response, response);

  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const {data, message} = error
    // console.log(data, message)
    // consoleLog(error.response.data);
    // console.log(error.response.status)
    // consoleLog(error.response.headers);
    Alert.alert(error.response?.status.toString() || 'Something went wrong', message)
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    // consoleLog(error.request);
    Alert.alert('Something went wrong')
  } else {
    // Something happened in setting up the request that triggered an Error
    // consoleLog('Error', error.message);
    Alert.alert('Something went wrong')
  }
}
