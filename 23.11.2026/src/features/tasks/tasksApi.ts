import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { TaskStatus } from './statuses'

export interface TaskFields {
  title: string
  status: TaskStatus
}

export interface Task extends TaskFields {
  id: string
  userId: string
}

type TaskKey = Pick<Task, 'id' | 'userId'>
type TaskFilter = { userId: string; status?: TaskStatus }

const taskTag = (id: string) => ({ type: 'Task' as const, id })
const listTag = (userId: string) => ({ type: 'TaskList' as const, id: userId })

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/',
    responseHandler: 'content-type',
  }),
  keepUnusedDataFor: 60,
  tagTypes: ['Task', 'TaskList'],
  endpoints: (build) => ({
    getTasks: build.query<Task[], TaskFilter>({
      query: (params) => ({ url: 'tasks', params }),
      providesTags: (tasks = [], _error, { userId }) => [
        listTag(userId),
        ...tasks.map(({ id }) => taskTag(id)),
      ],
    }),
    getTask: build.query<Task, string>({
      query: (id) => `tasks/${encodeURIComponent(id)}`,
      providesTags: (_task, _error, id) => [taskTag(id)],
    }),
    addTask: build.mutation<Task, Omit<Task, 'id'>>({
      query: (task) => ({ url: 'tasks', method: 'POST', body: task }),
      invalidatesTags: (_task, error, { userId }) => (error ? [] : [listTag(userId)]),
    }),
    updateTask: build.mutation<Task, Task>({
      query: ({ id, title, status }) => ({
        url: `tasks/${encodeURIComponent(id)}`,
        method: 'PATCH',
        body: { title, status },
      }),
      invalidatesTags: (_task, error, { id, userId }) => (
        error ? [] : [taskTag(id), listTag(userId)]
      ),
    }),
    deleteTask: build.mutation<unknown, TaskKey>({
      query: ({ id }) => ({ url: `tasks/${encodeURIComponent(id)}`, method: 'DELETE' }),
      invalidatesTags: (_task, error, { id, userId }) => (
        error ? [] : [taskTag(id), listTag(userId)]
      ),
    }),
  }),
})

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi
