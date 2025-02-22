import { Schedule } from "@/models/schedule.model";
import { User } from "@/models/user.model";
import { fetchUserSchedules, updateSchedule } from "@/services/apiService";
import { fetchAllSchedules, deleteSchedule, createSchedule } from "@/services/scheduleService";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useSchedulesPerUser = (user : User) => {
  return useQuery<Schedule[]>({
    queryKey: ['userSchedules'],
    queryFn: () => fetchUserSchedules(user._id),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};

export const useSchedules = () => {
  return useQuery<Schedule[]>({
    queryKey: ['schedules'],
    queryFn: () => fetchAllSchedules(),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};

export const useCreateSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation<Schedule, Error, Schedule>({
    mutationFn: async (newSchedule: Schedule) => {
      const response = await createSchedule(newSchedule);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSchedules'] });
    },
    onError: (error) => {
      console.error("Error creating schedule:", error);
    },
  });
}

export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();
  
  return useMutation<Schedule, Error, Schedule>({
    mutationFn: (updatedSchedule: Schedule) => updateSchedule(updatedSchedule),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSchedules'] });
    },
  });
}

export const useDeleteSchedule = () => {
  const queryClient = useQueryClient();
  
  return useMutation<void, Error, string>({
    mutationFn: async (scheduleId: string) => {
      await deleteSchedule(scheduleId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userSchedules'] });
    },
    onError: (error) => {
      console.error("Error deleting schedule:", error);
    },
  });
}
