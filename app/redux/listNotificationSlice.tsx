import {PayloadAction, createSlice} from '@reduxjs/toolkit'
import {DatumNotification} from 'app/api/notification/listNotification.type'
type initialType = {
  list: DatumNotification[]
  currentPage: number
  totalPages: number
  totalUnRead: number
  timingOrder: number
}
const initialState: initialType = {
  list: [],
  currentPage: 1,
  totalPages: 1,
  totalUnRead: 0,
  timingOrder: 0,
}
type typeUpdate = {
  is_read: number
  id: number
}
const listNotificationSlice = createSlice({
  name: 'listNotificationSlice',
  initialState,
  reducers: {
    setListNoti: (state: initialType, action: PayloadAction<DatumNotification[]>) => {
      state.list = action.payload
    },
    setTotalUnRead: (state: initialType, action: PayloadAction<number>) => {
      state.totalUnRead = action.payload
    },
    addTotalUnRead: (state: initialType) => {
      state.totalUnRead = state.totalUnRead + 1
    },
    subTotalUnRead: (state: initialType) => {
      if (state.totalUnRead !== 0) {
        state.totalUnRead = state.totalUnRead - 1
      }
    },
    setListNotiPaging: (state: initialType, action: PayloadAction<DatumNotification[]>) => {
      state.list = [...state.list, ...action.payload]
    },
    markAll: (state: initialType, action: PayloadAction<number>) => {
      state.list = state.list.map(sub => ({
        ...sub,
        status: action.payload,
      }))
    },
    updateNoti: (state: initialType, action: PayloadAction<typeUpdate>) => {
      const existingItem = state.list.find(item => item.id === action.payload.id)

      if (existingItem) {
        // Nếu đã tồn tại item với id trùng khớp, thực hiện cập nhật
        state.list = state.list.map(item =>
          item.id === action.payload.id
            ? {
                ...item,
                is_read: action.payload.is_read,
              }
            : item,
        )
      }
    },
    removeNoti: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter(i => i.id !== action.payload)
    },
    setCurrentPageNoti: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setTotalPagesNoti: (state, action: PayloadAction<number>) => {
      state.totalPages = action.payload
    },
    setTimingOrder: (state, action: PayloadAction<number>) => {
      state.timingOrder = action.payload
    },
  },
})

export const {
  setListNoti,
  setTotalUnRead,
  setListNotiPaging,
  markAll,
  updateNoti,
  removeNoti,
  setCurrentPageNoti,
  setTotalPagesNoti,
  addTotalUnRead,
  subTotalUnRead,
  setTimingOrder,
} = listNotificationSlice.actions
export default listNotificationSlice.reducer
