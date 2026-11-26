import { createAction, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: string
  name: string
  email: string
}

export interface UsersState {
  items: User[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

export const usersRequested = createAction('users/requested')

const initialState: UsersState = { items: [], status: 'idle', error: null }

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    usersLoading(state) {
      state.status = 'loading'
      state.error = null
    },
    usersLoaded(state, { payload }: PayloadAction<User[]>) {
      state.items = payload
      state.status = 'succeeded'
    },
    usersFailed(state, { payload }: PayloadAction<string>) {
      state.error = payload
      state.status = 'failed'
    },
  },
})

export const { usersLoading, usersLoaded, usersFailed } = usersSlice.actions
type StoreWithUsers = { users: UsersState }

export const selectUsers = (state: StoreWithUsers) => state.users.items
export const selectUsersStatus = (state: StoreWithUsers) => state.users.status
export const selectUsersError = (state: StoreWithUsers) => state.users.error
export const selectUserById = (state: StoreWithUsers, id: string | undefined) => (
  selectUsers(state).find((user) => user.id === id)
)

export default usersSlice.reducer
