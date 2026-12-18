import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMySkills, getSkills, replaceMySkills } from "../api/skills.api";
import { skillsKeys } from "./skillsKeys";

export function useSkillsCatalogueQuery() {
  return useQuery({
    queryKey: skillsKeys.catalogue(),
    queryFn: getSkills,
  });
}

export function useMySkillsQuery() {
  return useQuery({
    queryKey: skillsKeys.mine(),
    queryFn: getMySkills,
  });
}

export function useReplaceMySkillsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: replaceMySkills,
    onSuccess: async (updatedSkills) => {
      queryClient.setQueryData(skillsKeys.mine(), updatedSkills);
      await queryClient.invalidateQueries({ queryKey: skillsKeys.mine() });
    },
  });
}
