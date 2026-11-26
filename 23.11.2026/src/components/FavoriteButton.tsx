import { useDispatch, useSelector } from 'react-redux'
import { selectIsFavorite, toggleFavorite } from '../features/ui/uiSlice'
import type { User } from '../features/users/usersSlice'
import type { RootState } from '../store'

export default function FavoriteButton({ user }: { user: User }) {
  const dispatch = useDispatch()
  const isFavorite = useSelector((state: RootState) => selectIsFavorite(state, user.id))

  return (
    <button
      type="button"
      className="favorite"
      aria-label={`Избранное — ${user.name}`}
      aria-pressed={isFavorite}
      onClick={() => dispatch(toggleFavorite(user.id))}
    >
      {isFavorite ? 'В избранном' : 'В избранное'}
    </button>
  )
}
