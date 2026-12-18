import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getMyVerification,
  getVerifications,
  reviewVerification,
  submitVerification,
} from "../api/verification.api";
import { verificationKeys } from "./verificationKeys";

export function useMyVerificationQuery() {
  return useQuery({
    queryKey: verificationKeys.me(),
    queryFn: getMyVerification,
  });
}

export function useSubmitVerificationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitVerification,
    onSuccess: async (record) => {
      queryClient.setQueryData(verificationKeys.me(), record);
      await queryClient.invalidateQueries({ queryKey: verificationKeys.me() });
    },
  });
}

export function useVerificationsQueueQuery(statusFilter = "") {
  return useQuery({
    queryKey: verificationKeys.queue(statusFilter),
    queryFn: () => getVerifications(statusFilter),
  });
}

export function useReviewVerificationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ studentId, payload }) =>
      reviewVerification(studentId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: verificationKeys.all,
      });
    },
  });
}
