import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectUsersError, selectUsersStatus, usersRequested } from './usersSlice'

export default function useUsers() {
  const dispatch = useDispatch()
  const status = useSelector(selectUsersStatus)
  const error = useSelector(selectUsersError)

  useEffect(() => {
    if (status === 'idle') dispatch(usersRequested())
  }, [dispatch, status])

  return { status, error, refresh: () => dispatch(usersRequested()) }
}
