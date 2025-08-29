import {PayloadAction, createSlice} from '@reduxjs/toolkit'
import {ListFunds} from 'app/api/funds/listFunds.type'

type initialType = {
  list: ListFunds[]
  currentPage: number
  totalPages: number
}
const initialState: initialType = {
  list: [],
  currentPage: 1,
  totalPages: 1,
}
const listFundsSlice = createSlice({
  name: 'listFundsSlice',
  initialState,
  reducers: {
    setListFunds: (state: initialType, action: PayloadAction<ListFunds[]>) => {
      state.list = action.payload
    },
    setListFundsPaging: (state: initialType, action: PayloadAction<ListFunds[]>) => {
      state.list = [...state.list, ...action.payload]
    },
    setCurrentPageFunds: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setTotalPagesFunds: (state, action: PayloadAction<number>) => {
      state.totalPages = action.payload
    },
  },
})

export const {setListFunds, setListFundsPaging, setCurrentPageFunds, setTotalPagesFunds} =
  listFundsSlice.actions
export default listFundsSlice.reducer
