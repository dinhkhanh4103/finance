import {Action, ThunkAction, configureStore} from '@reduxjs/toolkit'
import loginSlice from './loginSlice'
import reactotron from '../../ReactotronConfig'
import userInfoSlice from './userInfoSlice'
import listNotificationSlice from './listNotificationSlice'
import listFundsSlice from './listFundsSlice'

export const store = configureStore({
  reducer: {
    loginSlice: loginSlice,
    listNotificationSlice: listNotificationSlice,
    userInfoSlice: userInfoSlice,
    listFundsSlice: listFundsSlice,
  },
  enhancers: __DEV__ ? [reactotron.createEnhancer!()] : [],
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export type AppThunk = ThunkAction<void, RootState, unknown, Action<string>>
