import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardKeys } from "../../dashboard/hooks/dashboardKeys";
import {
  getAssessmentTopics,
  getMyBadges,
  startQuiz,
  submitQuiz,
} from "../api/assessments.api";
import { assessmentKeys } from "./assessmentKeys";

export function useAssessmentTopicsQuery() {
  return useQuery({
    queryKey: assessmentKeys.topics(),
    queryFn: getAssessmentTopics,
    staleTime: 5 * 60 * 1000,
  });
}

export function useStartQuizMutation() {
  return useMutation({
    mutationFn: startQuiz,
  });
}

export function useSubmitQuizMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitQuiz,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: assessmentKeys.badges() }),
        queryClient.invalidateQueries({ queryKey: dashboardKeys.readiness() }),
      ]);
    },
  });
}

export function useMyBadgesQuery(options = {}) {
  return useQuery({
    queryKey: assessmentKeys.badges(),
    queryFn: getMyBadges,
    ...options,
  });
}
