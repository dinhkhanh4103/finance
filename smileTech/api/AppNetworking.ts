// import {showAlertMessage} from '@vn.starlingtech/helpers/messageHelper';
import axios, {AxiosRequestHeaders, Method} from 'axios'
import {isEqual} from 'lodash'
import Config from 'react-native-config'
import {showAlertMessage} from '../helpers/messageHelper'
import DataLocal from '../data/DataLocal'
import {Platform, PlatformOSType} from 'react-native'
export function generateRandomId(length = 10) {
  let result = ''
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  const charactersLength = characters.length
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }
  return result
}
type ErrMsgType = 'MANUAL' | 'FLASH' | 'ALERT'

let showingAlert = false

interface ApiHeader extends AxiosRequestHeaders {
  'Content-Type': string
  // 'Application-Authorization': string;/
  Accept: string
  'request-id'?: string
  os?: PlatformOSType
}

interface ApiParams {
  url: string
  params?: any
  header?: ApiHeader
  showMessage?: ErrMsgType
  isSilent?: boolean
}

const defaultHeader: ApiHeader = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
  'request-id': generateRandomId(5).toLowerCase(),
  os: Platform.OS,
}

const initApiParams = (props: ApiParams) => {
  const {url, params, header = getHeaders(props.header), showMessage = 'MANUAL', isSilent = true} = props
  return {
    url: url.includes('http') ? url : getApiUrl(url),
    params,
    header,
    showMessage,
    isSilent,
  }
}

export const initHeader = (token?: string) => {
  if (token) {
    axios.defaults.headers.common = {Token: token}
  }
}
const getDefaultHeaders = () => ({
  Accept: 'application/json',
  'Content-type': 'application/json',
  'request-id': generateRandomId(5).toLowerCase(),
  os: Platform.OS,
})

export function getHeaders(headers?: any) {
  // console.log('chay vào getHeaders')

  let requestHeaders = headers
  if (!headers) {
    // console.log('không có header')

    requestHeaders = getDefaultHeaders()
  }
  const accessToken = DataLocal.token.accessToken
  if (accessToken) {
    // console.log('có accessToken')

    requestHeaders.Authorization = 'Bearer ' + accessToken
  }
  // console.log('phần header đây: ', requestHeaders)

  return requestHeaders
}

export async function get(props: ApiParams) {
  const {
    url,
    params: getParams,
    // header = defaultHeader,
    header = getHeaders(props.header),
    isSilent,
  } = initApiParams(props)
  let params = getParams
  if (header['Content-Type'] === 'application/x-www-form-urlencoded') {
    params = JSON.stringify(params)
  }

  axios.defaults.headers.get = header

  return await axios
    .get(url, {params})
    .then(({data}) => data)
    .catch(error => {
      errorHandler(error, isSilent)
      throw new Error(error)
      // return null;
    })
}

export async function post(props: ApiParams) {
  const {
    url,
    params: postParams,
    header = getHeaders(props.header),
    // header = defaultHeader,
    isSilent,
  } = initApiParams(props)
  let params = postParams
  if (header['Content-Type'] === 'application/x-www-form-urlencoded') {
    params = JSON.stringify(params)
  }

  axios.defaults.headers.post = header

  return await axios
    .post(url, params)
    .then(
      ({data}) => data,
      // return handlerResponse(data, showMessage);
    )
    .catch(error => {
      console.log(JSON.stringify(error, '', 2));
      
      errorHandler(error, isSilent)
      throw new Error(error)
      // return null;
    })
}
export async function dele(props: ApiParams) {
  const {
    url,
    params: postParams,
    header = getHeaders(props.header),
    // header = defaultHeader,
    isSilent,
  } = initApiParams(props)

  let params = postParams
  if (header['Content-Type'] === 'application/x-www-form-urlencoded') {
    params = JSON.stringify(params)
  }

  axios.defaults.headers.delete = header
  const apiConfig = {
    method: 'delete' as Method,
    url: url,
    params: params,
    data: params,
    headers: header,
  }

  return await axios
    .request(apiConfig)
    // .delete(url, params)
    .then(
      ({data}) => data,
      // return handlerResponse(data, showMessage);
    )
    .catch(error => {
      errorHandler(error, isSilent)
      throw new Error(error)
      // return null;
    })
}

export const put = async (props: ApiParams) => {
  const {
    url,
    params: putParams,
    header = getHeaders(props.header),
    // header = defaultHeader,
    isSilent,
  } = initApiParams(props)
  // consoleLog(url, params);
  let params = putParams
  if (header) {
    axios.defaults.headers.put = header
    if (header['Content-Type'] === 'application/x-www-form-urlencoded') {
      params = JSON.stringify(params)
    }
  }

  return axios
    .put(url, params)
    .then(({data}) => data)
    .catch(error => {
      errorHandler(error, isSilent)
      throw new Error(error)
      // return null;
    })
}

export const errorHandler = (error: any, isSilent = true) => {
  // const errorJson = error.toJSON();
  // consoleLog(errorJson, 'errorJson');

  // const {response, message} = errorJson;
  // consoleLog(response, response);

  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const {message} = error
    // consoleLog(error.response.data);
    // consoleLog(error.response.headers);
    if (!isSilent && !showingAlert) {
      showingAlert = true
      showAlertMessage({
        title: error.response?.status.toString() || 'Something went wrong',
        message,
        onPress: () => {
          showingAlert = false
        },
        cancelable: false,
      })
    }
    return {message}
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    // consoleLog(error.request);
    if (!isSilent && !showingAlert) {
      showingAlert = true
      showAlertMessage({
        title: 'Something went wrong',
        message: '',
        onPress: () => {
          showingAlert = false
        },
        cancelable: false,
      })
    }
  } else {
    // Something happened in setting up the request that triggered an Error
    // consoleLog('Error', error.message);
    if (!isSilent && !showingAlert) {
      showingAlert = true
      showAlertMessage({
        title: 'Something went wrong',
        message: '',
        onPress: () => {
          showingAlert = false
        },
        cancelable: false,
      })
    }
  }
  return {message: 'Something went wrong'}
}

export const isSuccessResponse = (status?: number, successStatus = 1) => isEqual(status, successStatus)

export const getApiUrl = (apiStr: string) => `${Config.API_URI}${apiStr}`
