import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { isTaskStatus, taskStatuses } from '../features/tasks/statuses'
import type { TaskFields } from '../features/tasks/tasksApi'

interface TaskFormProps {
  task?: TaskFields
  isSaving: boolean
  disabled?: boolean
  onSave: (fields: TaskFields) => Promise<unknown>
  children?: ReactNode
}

interface Feedback {
  type: 'validation' | 'success' | 'error'
  text: string
}

const emptyTask: TaskFields = { title: '', status: 'todo' }

export default function TaskForm({ task, isSaving, disabled, onSave, children }: TaskFormProps) {
  const errorId = useId()
  const [draft, setDraft] = useState<TaskFields | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const values = draft ?? task ?? emptyTask
  const invalidTitle = feedback?.type === 'validation'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving || disabled) return

    const title = values.title.trim()
    if (!title) {
      setFeedback({ type: 'validation', text: 'Введите название задачи.' })
      return
    }

    setFeedback(null)
    const fields = { title, status: values.status }
    try {
      await onSave(fields)
      setDraft(task ? null : emptyTask)
      setFeedback({ type: 'success', text: task ? 'Изменения сохранены.' : 'Задача создана.' })
    } catch {
      // Черновик остаётся в форме, поэтому сохранение можно повторить.
      setFeedback({ type: 'error', text: 'Не удалось сохранить задачу. Повторите сохранение.' })
    }
  }

  function changeFields(fields: Partial<TaskFields>) {
    setDraft({ ...values, ...fields })
    setFeedback(null)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isSaving || disabled}>
        <label>
          Название
          <input
            name="title"
            value={values.title}
            required
            aria-invalid={invalidTitle}
            aria-describedby={invalidTitle ? errorId : undefined}
            onChange={(event) => changeFields({ title: event.target.value })}
          />
        </label>
        <label>
          Статус задачи
          <select
            name="status"
            value={values.status}
            onChange={(event) => {
              const status = event.target.value
              if (isTaskStatus(status)) changeFields({ status })
            }}
          >
            {Object.entries(taskStatuses).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <div className="actions">
          <button className="primary" type="submit">
            {isSaving ? 'Сохраняем…' : task ? 'Сохранить' : 'Создать'}
          </button>
          {children}
        </div>
      </fieldset>

      {feedback && (
        <p id={errorId} role={feedback.type === 'success' ? 'status' : 'alert'}>
          {feedback.text}
        </p>
      )}
    </form>
  )
}
