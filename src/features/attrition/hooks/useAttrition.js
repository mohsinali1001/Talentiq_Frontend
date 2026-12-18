import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { predictionsKeys } from "../../predictions/hooks/predictionsKeys";
import { getAttritionSchema, predictAttrition } from "../api/attrition.api";
import { attritionKeys } from "./attritionKeys";

export function useAttritionSchemaQuery() {
  return useQuery({
    queryKey: attritionKeys.schema(),
    queryFn: getAttritionSchema,
    staleTime: 10 * 60 * 1000,
  });
}

export function usePredictAttritionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: predictAttrition,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: predictionsKeys.all });
    },
  });
}
