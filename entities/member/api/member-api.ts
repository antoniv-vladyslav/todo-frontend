import { baseApi } from '@/shared/api/base-api';
import type { ListRole } from '@/shared/types/list-role';
import type { Member } from '../model/types';

export const memberApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMembers: builder.query<Member[], string>({
      query: (listId) => `/lists/${listId}/members`,
      providesTags: (_result, _error, listId) => [
        { type: 'Members', id: listId },
      ],
    }),

    addMember: builder.mutation<
      Member,
      { listId: string; email: string; role: ListRole }
    >({
      query: ({ listId, ...body }) => ({
        url: `/lists/${listId}/members`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, { listId }) => [
        { type: 'Members', id: listId },
        { type: 'List', id: listId },
        { type: 'Lists', id: 'LIST' },
      ],
    }),

    updateMemberRole: builder.mutation<
      Member,
      { listId: string; userId: string; role: ListRole }
    >({
      query: ({ listId, userId, role }) => ({
        url: `/lists/${listId}/members/${userId}`,
        method: 'PATCH',
        body: { role },
      }),
      invalidatesTags: (_result, _error, { listId }) => [
        { type: 'Members', id: listId },
      ],
    }),

    removeMember: builder.mutation<void, { listId: string; userId: string }>({
      query: ({ listId, userId }) => ({
        url: `/lists/${listId}/members/${userId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { listId }) => [
        { type: 'Members', id: listId },
        { type: 'List', id: listId },
        { type: 'Lists', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetMembersQuery,
  useAddMemberMutation,
  useUpdateMemberRoleMutation,
  useRemoveMemberMutation,
} = memberApi;
