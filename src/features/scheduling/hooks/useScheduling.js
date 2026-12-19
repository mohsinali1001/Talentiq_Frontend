import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSavedSchedules,
  saveInterviewSchedule,
  solveInterviewSchedule,
} from "../api/scheduling.api";
import { schedulingKeys } from "./schedulingKeys";

export function useSavedSchedulesQuery(options = {}) {
  return useQuery({
    queryKey: schedulingKeys.schedules(),
    queryFn: getSavedSchedules,
    ...options,
  });
}

export function useSolveScheduleMutation() {
  return useMutation({
    mutationFn: solveInterviewSchedule,
  });
}

export function useSaveScheduleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveInterviewSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulingKeys.schedules() });
    },
  });
}
