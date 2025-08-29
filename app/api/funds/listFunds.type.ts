import {FundTypeInvestor} from '../loan/loan.type'

export interface ListFunds {
  id: number
  amount_money: number
  interest_rate: string
  profit: number
  type: number
  status: number
  deleted: number
  created_date: string
  created_by: null
  updated_date: null | string
  updated_by: null
  user: user
  investor: investor
}
export interface user {
  id: number
  full_name: string
  avatar: string
}
export interface investor {
  id: number
  full_name: string
}

export interface RespDetail {
  code: number
  status: number
  message: string
  data: FundTypeInvestor
}
