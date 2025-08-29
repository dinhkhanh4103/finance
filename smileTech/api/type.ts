export type APIResponseType<T = {}> = {
  code: number
  status: number
  message: string
  data?: T
  error?: any
}

export type PagingResponse<T> = {
  data?: T
  total_items?: number
  total_page?: number
  current_page?: number
}

export type PagingParams<T = {}> = T & {
  page_size?: number
  page_index?: number
  type?: number
  key?: string
  content?: string
  status?: number
  condition?: 'course'
  store_id?: number
  name?: string
  phone?: string
  chat_room_id?: number
}
