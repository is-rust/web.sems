import type { ChangeEvent } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import { RequestError } from '../components/Feedback'
import TaskForm from '../components/TaskForm'
import { isTaskStatus, taskStatuses } from '../features/tasks/statuses'
import { useAddTaskMutation, useGetTasksQuery } from '../features/tasks/tasksApi'
import type { User } from '../features/users/usersSlice'

export default function UserTasksPage() {
  const { id: userId } = useOutletContext<User>()
  const [searchParams, setSearchParams] = useSearchParams()
  const rawStatus = searchParams.get('status')
  const status = isTaskStatus(rawStatus) ? rawStatus : ''

  const {
    currentData: tasks,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetTasksQuery(status ? { userId, status } : { userId })
  const [addTask, { isLoading: isSaving }] = useAddTaskMutation()

  function changeStatus(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value
    const next = new URLSearchParams(searchParams)
    if (value) next.set('status', value)
    else next.delete('status')

    setSearchParams(next)
  }

  return (
    <div className="task-columns">
      <section className="panel">
        <div className="section-header">
          <h2>Задачи</h2>
          <button type="button" disabled={isFetching} onClick={refetch}>Обновить</button>
        </div>
        <label className="filter">
          Фильтр по статусу
          <select value={status} onChange={changeStatus}>
            <option value="">Все статусы</option>
            {Object.entries(taskStatuses).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        {!tasks && (isLoading || isFetching) && <p role="status">Загружаем задачи…</p>}
        {tasks && isFetching && <p role="status">Обновляем задачи…</p>}
        {isError && <RequestError onRetry={refetch}>Не удалось загрузить задачи.</RequestError>}
        {tasks?.length === 0 && !isFetching && !isError && (
          <p className="muted">Задач с таким фильтром нет. Можно создать новую задачу.</p>
        )}
        {tasks && tasks.length > 0 && (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id}>
                <Link to={`/tasks/${task.id}`} state={{ search: searchParams.toString() }}>
                  {task.title}
                </Link>
                <span className={`status ${task.status}`}>{taskStatuses[task.status]}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>Новая задача</h2>
        <TaskForm
          key={userId}
          isSaving={isSaving}
          onSave={(fields) => addTask({ userId, ...fields }).unwrap()}
        />
      </section>
    </div>
  )
}
