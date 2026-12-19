import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCompanies,
  getMyCompany,
  upsertMyCompany,
} from "../api/companies.api";
import { companyKeys } from "./companyKeys";

export function useCompaniesQuery(options = {}) {
  return useQuery({
    queryKey: companyKeys.list(),
    queryFn: getCompanies,
    ...options,
  });
}

export function useMyCompanyQuery(options = {}) {
  return useQuery({
    queryKey: companyKeys.me(),
    queryFn: getMyCompany,
    ...options,
  });
}

export function useUpsertCompanyMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: upsertMyCompany,
    onSuccess: (updated) => {
      queryClient.setQueryData(companyKeys.me(), updated);
      queryClient.invalidateQueries({ queryKey: companyKeys.list() });
    },
  });
}
