import type { Dispatch, Middleware } from '@reduxjs/toolkit'
import {
  selectUsersStatus,
  usersFailed,
  usersLoaded,
  usersLoading,
  usersRequested,
  type User,
  type UsersState,
} from './usersSlice'

async function loadUsers(dispatch: Dispatch) {
  dispatch(usersLoading())

  try {
    const response = await fetch('/api/users')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const users: User[] = await response.json()
    dispatch(usersLoaded(users))
  } catch (error) {
    dispatch(usersFailed(error instanceof Error ? error.message : String(error)))
  }
}

export const usersMiddleware: Middleware<object, { users: UsersState }> = (
  { dispatch, getState },
) => (next) => (action) => {
  const result = next(action)

  if (usersRequested.match(action) && selectUsersStatus(getState()) !== 'loading') {
    void loadUsers(dispatch)
  }

  return result
}
