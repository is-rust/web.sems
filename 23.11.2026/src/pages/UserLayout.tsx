import { useSelector } from 'react-redux'
import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router'
import FavoriteButton from '../components/FavoriteButton'
import { NotFound, RequestError } from '../components/Feedback'
import useUsers from '../features/users/useUsers'
import { selectUserById, type User } from '../features/users/usersSlice'
import type { RootState } from '../store'

export default function UserLayout() {
  const { userId } = useParams()
  const user = useSelector((state: RootState) => selectUserById(state, userId))
  const { status, error, refresh } = useUsers()

  if (status === 'idle' || status === 'loading') {
    return <p role="status">Загружаем профиль…</p>
  }
  if (status === 'failed') {
    return <RequestError onRetry={refresh}>Не удалось загрузить профиль ({error}).</RequestError>
  }
  if (!user) return <NotFound>Участник не найден</NotFound>

  return (
    <>
      <div className="section-header">
        <h1>{user.name}</h1>
        <FavoriteButton user={user} />
      </div>

      <nav className="nav tabs" aria-label="Страницы участника">
        <NavLink to="." end>Профиль</NavLink>
        <NavLink to="tasks">Задачи</NavLink>
      </nav>

      <Outlet context={user} />
    </>
  )
}

export function UserProfile() {
  const user = useOutletContext<User>()

  return (
    <section className="panel">
      <h2>Профиль</h2>
      <p>Почта <a href={`mailto:${user.email}`}>{user.email}</a></p>
      <Link to="tasks">Открыть задачи</Link>
    </section>
  )
}
