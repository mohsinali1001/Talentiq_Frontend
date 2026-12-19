import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { jobsKeys } from "../../jobs/hooks/jobsKeys";
import {
  bulkUpdateApplicationStatus,
  compareCandidates,
  createRecruiterJob,
  generateJobDescriptionDraft,
  getJobApplicants,
  getRecruiterOverview,
  rankAllCandidates,
  updateApplicationStatus,
  updateRecruiterJob,
} from "../api/recruiter.api";
import { recruiterKeys } from "./recruiterKeys";

export function useRecruiterOverviewQuery(options = {}) {
  return useQuery({
    queryKey: recruiterKeys.overview(),
    queryFn: getRecruiterOverview,
    ...options,
  });
}

export function useJobApplicantsQuery(jobId, options = {}) {
  return useQuery({
    queryKey: recruiterKeys.applicants(jobId),
    queryFn: () => getJobApplicants(jobId),
    enabled: Boolean(jobId),
    ...options,
  });
}

export function useGenerateJobDescriptionMutation() {
  return useMutation({
    mutationFn: generateJobDescriptionDraft,
  });
}

export function useCreateRecruiterJobMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRecruiterJob,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recruiterKeys.overview() });
      if (created?.id) {
        queryClient.setQueryData(jobsKeys.detail(created.id), created);
      }
    },
  });
}

export function useUpdateRecruiterJobMutation(jobId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => updateRecruiterJob(jobId, payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: jobsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: recruiterKeys.overview() });
      if (jobId) {
        queryClient.setQueryData(jobsKeys.detail(jobId), updated);
      }
    },
  });
}

export function useUpdateApplicationStatusMutation(jobId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ applicationId, payload }) =>
      updateApplicationStatus(applicationId, payload),
    onSuccess: () => {
      if (jobId) {
        queryClient.invalidateQueries({
          queryKey: recruiterKeys.applicants(jobId),
        });
      }
      queryClient.invalidateQueries({ queryKey: recruiterKeys.overview() });
    },
  });
}

export function useBulkUpdateApplicationStatusMutation(jobId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkUpdateApplicationStatus,
    onSuccess: () => {
      if (jobId) {
        queryClient.invalidateQueries({
          queryKey: recruiterKeys.applicants(jobId),
        });
      }
      queryClient.invalidateQueries({ queryKey: recruiterKeys.overview() });
    },
  });
}

export function useRankAllCandidatesMutation(jobId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => rankAllCandidates(jobId),
    onSuccess: () => {
      if (jobId) {
        queryClient.invalidateQueries({
          queryKey: recruiterKeys.applicants(jobId),
        });
      }
      queryClient.invalidateQueries({ queryKey: recruiterKeys.overview() });
    },
  });
}

export function useCompareCandidatesMutation(jobId) {
  return useMutation({
    mutationFn: (payload) => compareCandidates(jobId, payload),
  });
}
