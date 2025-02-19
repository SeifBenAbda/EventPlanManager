import { useQuery } from '@tanstack/react-query';
import { User } from '@/models/user.model';
import { fetchAllUsers } from '../services/apiService';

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


export default useUsers;
