import { baseApi } from '@/shared/api/base-api';
import type { Task } from '../model/types';

const listTag = (listId: string) => `LIST-${listId}` as const;

export const taskApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<Task[], string>({
      query: (listId) => `/lists/${listId}/tasks`,
      providesTags: (result, _error, listId) =>
        result
          ? [
              ...result.map((task) => ({ type: 'Tasks' as const, id: task.id })),
              { type: 'Tasks' as const, id: listTag(listId) },
            ]
          : [{ type: 'Tasks' as const, id: listTag(listId) }],
    }),

    createTask: builder.mutation<
      Task,
      { listId: string; title: string; description?: string }
    >({
      query: ({ listId, ...body }) => ({
        url: `/lists/${listId}/tasks`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, { listId }) => [
        { type: 'Tasks', id: listTag(listId) },
        { type: 'List', id: listId },
        { type: 'Lists', id: 'LIST' },
      ],
    }),

    updateTask: builder.mutation<
      Task,
      { listId: string; taskId: string; title?: string; description?: string }
    >({
      query: ({ listId, taskId, ...body }) => ({
        url: `/lists/${listId}/tasks/${taskId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_result, _error, { taskId }) => [
        { type: 'Tasks', id: taskId },
      ],
    }),

    toggleTask: builder.mutation<
      Task,
      { listId: string; taskId: string; completed: boolean }
    >({
      query: ({ listId, taskId, completed }) => ({
        url: `/lists/${listId}/tasks/${taskId}/completed`,
        method: 'PATCH',
        body: { completed },
      }),
      async onQueryStarted(
        { listId, taskId, completed },
        { dispatch, queryFulfilled },
      ) {
        const patch = dispatch(
          taskApi.util.updateQueryData('getTasks', listId, (draft) => {
            const task = draft.find((item) => item.id === taskId);
            if (task) {
              task.completed = completed;
            }
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),

    deleteTask: builder.mutation<void, { listId: string; taskId: string }>({
      query: ({ listId, taskId }) => ({
        url: `/lists/${listId}/tasks/${taskId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { listId, taskId }) => [
        { type: 'Tasks', id: listTag(listId) },
        { type: 'Tasks', id: taskId },
        { type: 'List', id: listId },
        { type: 'Lists', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useToggleTaskMutation,
  useDeleteTaskMutation,
} = taskApi;
