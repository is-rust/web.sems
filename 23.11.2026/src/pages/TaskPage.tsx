import { skipToken } from '@reduxjs/toolkit/query'
import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { NotFound, RequestError } from '../components/Feedback'
import TaskForm from '../components/TaskForm'
import {
  useDeleteTaskMutation,
  useGetTaskQuery,
  useUpdateTaskMutation,
  type Task,
} from '../features/tasks/tasksApi'

export default function TaskPage() {
  const { taskId } = useParams()
  const { currentData: task, isFetching, error, refetch } = useGetTaskQuery(taskId ?? skipToken)
  const isNotFound = error && 'status' in error && error.status === 404

  if (!taskId || (!isFetching && isNotFound)) return <NotFound>Задача не найдена</NotFound>

  return (
    <section className="panel editor">
      <h1>Задача</h1>
      {isFetching && <p role="status">{task ? 'Обновляем задачу…' : 'Загружаем задачу…'}</p>}
      {!isFetching && error && (
        <RequestError onRetry={refetch}>Не удалось загрузить задачу.</RequestError>
      )}
      {task && <TaskEditor key={task.id} task={task} />}
    </section>
  )
}

function TaskEditor({ task }: { task: Task }) {
  const navigate = useNavigate()
  const { state }: { state: { search?: string } | null } = useLocation()
  const [updateTask, { isLoading: isSaving }] = useUpdateTaskMutation()
  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation()
  const [deleteError, setDeleteError] = useState(false)
  const listUrl = { pathname: `/users/${task.userId}/tasks`, search: state?.search }

  async function handleDelete() {
    if (!window.confirm('Удалить эту задачу?')) return

    setDeleteError(false)
    try {
      await deleteTask({ id: task.id, userId: task.userId }).unwrap()
      // После удаления возвращаемся к тому же фильтру списка.
      navigate(listUrl, { replace: true })
    } catch {
      setDeleteError(true)
    }
  }

  return (
    <>
      <p><Link to={listUrl}>К задачам участника</Link></p>
      <TaskForm
        task={task}
        isSaving={isSaving}
        disabled={isDeleting}
        onSave={(fields) => updateTask({ id: task.id, userId: task.userId, ...fields }).unwrap()}
      >
        <button className="danger" type="button" onClick={handleDelete}>
          {isDeleting ? 'Удаляем…' : 'Удалить'}
        </button>
      </TaskForm>
      {deleteError && <p role="alert">Не удалось удалить задачу. Повторите удаление.</p>}
    </>
  )
}
