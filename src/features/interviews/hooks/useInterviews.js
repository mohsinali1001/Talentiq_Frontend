import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardKeys } from "../../dashboard/hooks/dashboardKeys";
import {
  getInterviewDetail,
  getMyInterviewHistory,
  startInterview,
  submitInterviewAnswer,
} from "../api/interviews.api";
import { interviewKeys } from "./interviewKeys";

export function useInterviewHistoryQuery(options = {}) {
  return useQuery({
    queryKey: interviewKeys.history(),
    queryFn: getMyInterviewHistory,
    ...options,
  });
}

export function useInterviewDetailQuery(sessionId, options = {}) {
  return useQuery({
    queryKey: interviewKeys.detail(sessionId),
    queryFn: () => getInterviewDetail(sessionId),
    enabled: Boolean(sessionId),
    ...options,
  });
}

export function useStartInterviewMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startInterview,
    onSuccess: (session) => {
      queryClient.invalidateQueries({ queryKey: interviewKeys.history() });
      if (session?.id) {
        queryClient.setQueryData(interviewKeys.detail(session.id), {
          session,
          answers: [],
        });
      }
    },
  });
}

export function useSubmitInterviewAnswerMutation(sessionId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => submitInterviewAnswer(sessionId, payload),
    onSuccess: () => {
      if (sessionId) {
        queryClient.invalidateQueries({
          queryKey: interviewKeys.detail(sessionId),
        });
      }
      queryClient.invalidateQueries({ queryKey: interviewKeys.history() });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.readiness() });
    },
  });
}
