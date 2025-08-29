export type paramCreateAddress = {
  address_detail?: AddressDetail
}

export type responseCreateAddress = {
  status?: number
  deleted?: boolean
  created_date?: string
  id?: number
  user_id?: number
}

type AddressDetail = {
  city?: City
  district?: City
  ward?: City
  detail?: string
}

type City = {
  id?: number
  name?: string
  value?: string
}
