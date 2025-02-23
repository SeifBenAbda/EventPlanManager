import { Schedule } from "@/models/schedule.model";
import { User } from "@/models/user.model";
import { fetchAllSchedules, deleteSchedule, createSchedule, updateSchedule, fetchUserSchedules } from "@/services/scheduleService";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface scheduleResponse {
  schedules: Schedule[];
}

export const useSchedulesPerUser = (user : User) => {
  return useQuery<scheduleResponse>({
    queryKey: ['userSchedules'],
    queryFn: () => fetchUserSchedules(user._id),
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
};

export const useSchedules = () => {
  return useQuery<scheduleResponse>({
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
