export type ResponseListQuestion = {
  id: number
  user_id?: number
  category_id?: number
  content_question?: string
  status?: number
  deleted?: number
  created_date?: string
  created_by?: string
  updated_date?: string
  updated_by?: string
  answer_question?: {
    id?: number
    total_like?: number
    total_unlike?: number
  }
}

export type ResponseDetailQuestion = {
  id?: number
  user_id?: number
  category_id?: number
  content_question?: string
  status?: number
  deleted?: number
  created_date?: string
  updated_date?: string
  category?: {
    id?: number
    image_url?: string
    topic_name?: string
  }
  answer_question?: {
    id?: number
    content_answer?: string
  }
  is_like?: number
  is_unlike?: number
}

export type ResponseListTopic = {
  id: number
  user_id?: number
  image_url?: string
  name_brand_car?: null
  topic_name: string
  type?: number
  status?: number
  deleted?: number
  created_date?: string
  created_by?: null
  updated_date?: null
  updated_by?: null
}

export type ParamsSendRequest = {
  category_id?: number
  content_question?: string
}
