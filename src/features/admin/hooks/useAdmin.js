import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { careerPathKeys } from "../../career-path/hooks/careerPathKeys";
import { skillsKeys } from "../../skills/hooks/skillsKeys";
import {
  createCareerRole,
  createSkillEdge,
  createSkillNode,
  deleteCareerRole,
  deleteSkillEdge,
  deleteSkillNode,
  getAdminSummary,
  getAdminUsers,
  getConsentedStudents,
  updateCareerRole,
  updateSkillNode,
  updateUserRole,
} from "../api/admin.api";
import { adminKeys } from "./adminKeys";

export function useAdminSummaryQuery(options = {}) {
  return useQuery({
    queryKey: adminKeys.summary(),
    queryFn: getAdminSummary,
    ...options,
  });
}

export function useConsentedStudentsQuery(
  { page = 1, page_size = 10 } = {},
  options = {},
) {
  return useQuery({
    queryKey: adminKeys.students(page, page_size),
    queryFn: () => getConsentedStudents({ page, page_size }),
    ...options,
  });
}

export function useAdminUsersQuery(
  { page = 1, page_size = 10 } = {},
  options = {},
) {
  return useQuery({
    queryKey: adminKeys.users(page, page_size),
    queryFn: () => getAdminUsers({ page, page_size }),
    ...options,
  });
}

export function useUpdateUserRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, payload }) => updateUserRole(userId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useCreateSkillNodeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSkillNode,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: skillsKeys.catalogue() });
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}

export function useUpdateSkillNodeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ skillId, payload }) => updateSkillNode(skillId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: skillsKeys.catalogue() });
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}

export function useDeleteSkillNodeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSkillNode,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: skillsKeys.catalogue() });
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}

export function useCreateSkillEdgeMutation() {
  return useMutation({
    mutationFn: createSkillEdge,
  });
}

export function useDeleteSkillEdgeMutation() {
  return useMutation({
    mutationFn: deleteSkillEdge,
  });
}

export function useCreateCareerRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCareerRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}

export function useUpdateCareerRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roleId, payload }) => updateCareerRole(roleId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}

export function useDeleteCareerRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCareerRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careerPathKeys.roles() });
    },
  });
}
