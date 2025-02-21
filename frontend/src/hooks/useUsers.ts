import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { User } from '@/models/user.model';
import { createUser, deleteUser, fetchAllUsers, updateUser } from '../services/apiService';

interface ApiResponse {
    users: User[];
    status: number;
  }

export const useUsers = () => {
  return useQuery<ApiResponse>({
    queryKey: ['users'], // Include all dependencies in the key
    queryFn: () => fetchAllUsers(),
    staleTime: 0, // Data is always considered stale
    refetchOnWindowFocus: false, // Optional: Disable refetching on window focus if not needed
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
            // Invalidate and refetch the users list
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
};



export interface CreatedUser {
    username: string;
    password: string;
    role: string;
}



export const useCreateUser = () => {
    const queryClient = useQueryClient();
    return useMutation<User, Error, CreatedUser>({
        mutationFn: async (createdUser: CreatedUser) => {
            const response = await createUser(createdUser);
            return response.user;
        },
        onSuccess: () => {
            // Invalidate and refetch the users list
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
    });
}


export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>({
        mutationFn: async (userId: string) => {
            await deleteUser(userId); // Call the API to delete the user
        },
        onSuccess: () => {
            // Invalidate and refetch the users list
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (error) => {
            // Handle errors (e.g., show a toast notification)
            console.error("Error deleting user:", error);
        },
    });
};


export default useUsers;
