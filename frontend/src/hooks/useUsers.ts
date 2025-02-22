import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { User } from '@/models/user.model';
import { createUser, deleteUser, fetchAllUsers, updateUser, updateUserPassword } from '../services/apiService';

interface ApiResponse {
    users: User[];
    status: number;
  }

export const useUsers = () => {
  return useQuery<ApiResponse>({
    queryKey: ['users'],
    queryFn: () => fetchAllUsers(),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};


interface updateUserResponse {
    user: User;
    status: number;
}

export const useUpdateUser = () => {
    const queryClient = useQueryClient();
    
    return useMutation<updateUserResponse, Error, User>({
        mutationFn: (updatedUser: User) => updateUser(updatedUser),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
};



export const useUpdateUserPassword = () => {
    const queryClient = useQueryClient();
    return useMutation<updateUserResponse, Error, CreatedUser>({
        mutationFn: (updatedUser: CreatedUser) => updateUserPassword(updatedUser, updatedUser.userId!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
}


export interface CreatedUser {
    username: string;
    password: string;
    role: string;
    userId?: string | undefined;
}


export const useCreateUser = () => {
    const queryClient = useQueryClient();
    return useMutation<User, Error, CreatedUser>({
        mutationFn: async (createdUser: CreatedUser) => {
            const response = await createUser(createdUser);
            return response.user;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
}


export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>({
        mutationFn: async (userId: string) => {
            await deleteUser(userId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (error) => {
            console.error("Error deleting user:", error);
        },
    });
};


export default useUsers;
