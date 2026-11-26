export const taskStatuses = {
  todo: 'К выполнению',
  doing: 'В работе',
  done: 'Готово',
}

export type TaskStatus = keyof typeof taskStatuses

export function isTaskStatus(value: string | null): value is TaskStatus {
  return value !== null && Object.hasOwn(taskStatuses, value)
}
