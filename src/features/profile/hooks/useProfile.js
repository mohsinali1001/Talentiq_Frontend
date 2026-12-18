import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../app/providers/AuthProvider";
import {
  getMyProfile,
  getMyStudentProfile,
  updateMyProfile,
  updateMyStudentProfile,
} from "../api/profile.api";
import { profileKeys } from "./profileKeys";

export function useMyProfileQuery() {
  return useQuery({
    queryKey: profileKeys.me(),
    queryFn: getMyProfile,
  });
}

export function useUpdateMyProfileMutation() {
  const queryClient = useQueryClient();
  const { refreshProfile } = useAuth();

  return useMutation({
    mutationFn: updateMyProfile,
    onSuccess: async (updatedProfile) => {
      queryClient.setQueryData(profileKeys.me(), updatedProfile);
      await queryClient.invalidateQueries({ queryKey: profileKeys.me() });
      try {
        await refreshProfile();
      } catch {
        // Keep query cache updated even if background auth context refresh fails.
      }
    },
  });
}

export function useMyStudentProfileQuery(options = {}) {
  return useQuery({
    queryKey: profileKeys.student(),
    queryFn: getMyStudentProfile,
    ...options,
  });
}

export function useUpdateMyStudentProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMyStudentProfile,
    onSuccess: async (savedProfile) => {
      queryClient.setQueryData(profileKeys.student(), savedProfile);
      await queryClient.invalidateQueries({ queryKey: profileKeys.student() });
    },
  });
}
