import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { predictionsKeys } from "../../predictions/hooks/predictionsKeys";
import { getPlacementSchema, predictPlacement } from "../api/placement.api";
import { placementKeys } from "./placementKeys";

export function usePlacementSchemaQuery() {
  return useQuery({
    queryKey: placementKeys.schema(),
    queryFn: getPlacementSchema,
    staleTime: 10 * 60 * 1000,
  });
}

export function usePredictPlacementMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: predictPlacement,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: predictionsKeys.all });
    },
  });
}
