import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  applyToJob,
  getJobById,
  getJobs,
  getMyApplications,
  getMySavedJobs,
  saveJob,
  unsaveJob,
} from "../api/jobs.api";
import { jobsKeys } from "./jobsKeys";

export function useJobsQuery(filters = {}, options = {}) {
  return useQuery({
    queryKey: jobsKeys.list(filters),
    queryFn: () => getJobs(filters),
    ...options,
  });
}

export function useJobDetailQuery(jobId, options = {}) {
  return useQuery({
    queryKey: jobsKeys.detail(jobId),
    queryFn: () => getJobById(jobId),
    enabled: Boolean(jobId),
    ...options,
  });
}

export function useSavedJobsQuery(options = {}) {
  return useQuery({
    queryKey: jobsKeys.saved(),
    queryFn: getMySavedJobs,
    ...options,
  });
}

export function useMyApplicationsQuery(options = {}) {
  return useQuery({
    queryKey: jobsKeys.applications(),
    queryFn: getMyApplications,
    ...options,
  });
}

export function useSaveJobMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveJob,
    onSuccess: (_data, jobId) => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.saved() });
      if (jobId) {
        queryClient.invalidateQueries({ queryKey: jobsKeys.detail(jobId) });
      }
    },
  });
}

export function useUnsaveJobMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unsaveJob,
    onSuccess: (_data, jobId) => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.saved() });
      if (jobId) {
        queryClient.invalidateQueries({ queryKey: jobsKeys.detail(jobId) });
      }
    },
  });
}

export function useApplyToJobMutation(jobId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => applyToJob(jobId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.applications() });
      if (jobId) {
        queryClient.invalidateQueries({ queryKey: jobsKeys.detail(jobId) });
      }
    },
  });
}
