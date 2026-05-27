import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createUser,
  generateNewPassword,
  getUserById,
  getUsers,
  updateUser,
  updateUserStatus,
} from '@/core/api/users'
import type { CreateUserPayload, UpdateUserPayload, UserStatus } from '@/core/types/user'

export const USERS_KEY = ['users']

export const useGetUsers = () =>
  useQuery({
    queryKey: USERS_KEY,
    queryFn: getUsers,
  })

export const useGetUser = (id: number) =>
  useQuery({
    queryKey: [...USERS_KEY, id],
    queryFn: () => getUserById(id),
    enabled: id > 0,
  })

export const useCreateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateUserPayload) => createUser(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateUserPayload }) =>
      updateUser(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  })
}

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: UserStatus }) =>
      updateUserStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  })
}

export const useGeneratePassword = () =>
  useMutation({
    mutationFn: (id: number) => generateNewPassword(id),
  })
