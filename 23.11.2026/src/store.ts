import { configureStore } from '@reduxjs/toolkit'
import { tasksApi } from './features/tasks/tasksApi'
import uiReducer, { selectFavoriteIds } from './features/ui/uiSlice'
import { usersMiddleware } from './features/users/usersMiddleware'
import usersReducer from './features/users/usersSlice'

const favoritesKey = 'team-tracker:favoriteUserIds'

function readFavorites() {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(favoritesKey) ?? '[]')
    return Array.isArray(ids)
      ? [...new Set(ids.filter((id): id is string => typeof id === 'string'))]
      : []
  } catch {
    return []
  }
}

let favoriteIds = readFavorites()

export const store = configureStore({
  reducer: {
    users: usersReducer,
    ui: uiReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  preloadedState: { ui: { favoriteUserIds: favoriteIds } },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(
    usersMiddleware,
    tasksApi.middleware,
  ),
})

export type RootState = ReturnType<typeof store.getState>

// Записываем только избранное и только при его изменении.
store.subscribe(() => {
  const nextIds = selectFavoriteIds(store.getState())
  if (nextIds === favoriteIds) return

  favoriteIds = nextIds
  try {
    localStorage.setItem(favoritesKey, JSON.stringify(nextIds))
  } catch {
    // При недоступном хранилище избранное работает до закрытия страницы.
  }
})
