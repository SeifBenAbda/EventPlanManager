import { Schedule } from "@/models/schedule.model";
import { User } from "@/models/user.model";
import { fetchUserSchedules, updateSchedule } from "@/services/apiService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";



export const useSchedulesPerUser = (user : User) => {
  return useQuery<Schedule[]>({
    queryKey: ['userSchedules'],
    queryFn: () => fetchUserSchedules(user._id),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};


export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Schedule, Error, Schedule>({
    mutationFn: (updatedSchedule: Schedule) => updateSchedule(updatedSchedule),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSchedules'] });
    },
  });
}
