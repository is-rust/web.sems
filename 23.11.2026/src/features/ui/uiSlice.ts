import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { selectUsers } from '../users/usersSlice'

interface UiState {
  favoriteUserIds: string[]
}

const initialState: UiState = { favoriteUserIds: [] }

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleFavorite(state, { payload: userId }: PayloadAction<string>) {
      const ids = state.favoriteUserIds
      state.favoriteUserIds = ids.includes(userId)
        ? ids.filter((id) => id !== userId)
        : [...ids, userId]
    },
  },
})

export const { toggleFavorite } = uiSlice.actions

type StoreWithUi = { ui: UiState }

export const selectFavoriteIds = (state: StoreWithUi) => state.ui.favoriteUserIds
export const selectIsFavorite = (state: StoreWithUi, id: string) => selectFavoriteIds(state).includes(id)
export const selectFavoriteCount = (state: StoreWithUi) => selectFavoriteIds(state).length

export const selectFavoriteUsers = createSelector(
  [selectUsers, selectFavoriteIds],
  (users, ids) => users.filter((user) => ids.includes(user.id)),
)

export default uiSlice.reducer
