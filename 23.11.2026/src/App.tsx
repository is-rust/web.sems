import { lazy, Suspense } from 'react'
import { useSelector } from 'react-redux'
import { Link, NavLink, Navigate, Route, Routes } from 'react-router'
import { NotFound } from './components/Feedback'
import { selectFavoriteCount } from './features/ui/uiSlice'
import UserLayout, { UserProfile } from './pages/UserLayout'
import UsersPage from './pages/UsersPage'
import UserTasksPage from './pages/UserTasksPage'

const TaskPage = lazy(() => import('./pages/TaskPage'))

export default function App() {
  const favoriteCount = useSelector(selectFavoriteCount)

  return (
    <>
      <header className="topbar">
        <div className="shell topbar-content">
          <Link className="brand" to="/users">Командный трекер</Link>
          <nav className="nav" aria-label="Основная навигация">
            <NavLink to="/users">Команда</NavLink>
            <NavLink to="/favorites">Избранное <span className="count">{favoriteCount}</span></NavLink>
          </nav>
        </div>
      </header>

      <main className="shell content">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:userId" element={<UserLayout />}>
            <Route index element={<UserProfile />} />
            <Route path="tasks" element={<UserTasksPage />} />
          </Route>
          <Route
            path="/tasks/:taskId"
            element={(
              <Suspense fallback={<p role="status">Загружаем страницу…</p>}>
                <TaskPage />
              </Suspense>
            )}
          />
          <Route path="/favorites" element={<UsersPage favoritesOnly />} />
          <Route path="*" element={<NotFound>Страница не найдена</NotFound>} />
        </Routes>
      </main>
    </>
  )
}
