import { baseApi } from '@/shared/api/base-api';
import type { TodoList } from '../model/types';

const LISTS_ID = 'LIST' as const;

export const listApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLists: builder.query<TodoList[], void>({
      query: () => '/lists',
      providesTags: (result) =>
        result
          ? [
              ...result.map((list) => ({ type: 'List' as const, id: list.id })),
              { type: 'Lists' as const, id: LISTS_ID },
            ]
          : [{ type: 'Lists' as const, id: LISTS_ID }],
    }),

    getList: builder.query<TodoList, string>({
      query: (id) => `/lists/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'List', id }],
    }),

    createList: builder.mutation<TodoList, { name: string }>({
      query: (body) => ({ url: '/lists', method: 'POST', body }),
      invalidatesTags: [{ type: 'Lists', id: LISTS_ID }],
    }),

    renameList: builder.mutation<TodoList, { id: string; name: string }>({
      query: ({ id, name }) => ({
        url: `/lists/${id}`,
        method: 'PATCH',
        body: { name },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Lists', id: LISTS_ID },
        { type: 'List', id },
      ],
    }),

    deleteList: builder.mutation<void, string>({
      query: (id) => ({ url: `/lists/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Lists', id: LISTS_ID }],
    }),
  }),
});

export const {
  useGetListsQuery,
  useGetListQuery,
  useCreateListMutation,
  useRenameListMutation,
  useDeleteListMutation,
} = listApi;
