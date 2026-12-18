import { useMutation, useQuery } from "@tanstack/react-query";
import {
  compareCareerPaths,
  getCareerRoles,
  runPlacementWhatIf,
  searchCareerPath,
} from "../api/careerPath.api";
import { careerPathKeys } from "./careerPathKeys";

export function useCareerRolesQuery(options = {}) {
  return useQuery({
    queryKey: careerPathKeys.roles(),
    queryFn: getCareerRoles,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useSearchCareerPathMutation() {
  return useMutation({
    mutationFn: searchCareerPath,
  });
}

export function useCompareCareerPathsMutation() {
  return useMutation({
    mutationFn: compareCareerPaths,
  });
}

export function usePlacementWhatIfMutation() {
  return useMutation({
    mutationFn: runPlacementWhatIf,
  });
}
