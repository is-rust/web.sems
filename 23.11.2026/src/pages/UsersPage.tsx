import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import FavoriteButton from '../components/FavoriteButton'
import { RequestError } from '../components/Feedback'
import { selectFavoriteUsers } from '../features/ui/uiSlice'
import useUsers from '../features/users/useUsers'
import { selectUsers } from '../features/users/usersSlice'

export default function UsersPage({ favoritesOnly = false }: { favoritesOnly?: boolean }) {
  const users = useSelector(favoritesOnly ? selectFavoriteUsers : selectUsers)
  const { status, error, refresh } = useUsers()
  const isLoading = status === 'idle' || status === 'loading'

  return (
    <section>
      <div className="section-header">
        <h1>{favoritesOnly ? 'Избранные участники' : 'Участники команды'}</h1>
        {status === 'succeeded' && <button type="button" onClick={refresh}>Обновить</button>}
      </div>

      {isLoading && <p role="status">Загружаем участников…</p>}
      {status === 'failed' && (
        <RequestError onRetry={refresh}>Не удалось загрузить участников ({error}).</RequestError>
      )}

      {status === 'succeeded' && (users.length ? (
        <ul className="user-grid">
          {users.map((user) => (
            <li key={user.id} className="panel user-card">
              <div className="avatar" aria-hidden="true">
                {user.name.split(' ').map((part) => part[0]).join('')}
              </div>
              <div>
                <h2><Link to={`/users/${user.id}`}>{user.name}</Link></h2>
                <p className="muted">{user.email}</p>
              </div>
              <FavoriteButton user={user} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel muted">
          {favoritesOnly ? 'В избранном пока никого нет.' : 'В команде пока нет участников.'}
        </p>
      ))}
    </section>
  )
}
