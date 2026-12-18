import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deletePrediction,
  exportPredictions,
  getModels,
  getPredictionById,
  getPredictions,
} from "../api/predictions.api";
import { modelsKeys, predictionsKeys } from "./predictionsKeys";

export function usePredictionsQuery(filters, options = {}) {
  return useQuery({
    queryKey: predictionsKeys.list(filters),
    queryFn: () => getPredictions(filters),
    ...options,
  });
}

export function usePredictionDetailQuery(predictionId) {
  return useQuery({
    queryKey: predictionsKeys.detail(predictionId),
    queryFn: () => getPredictionById(predictionId),
    enabled: Boolean(predictionId),
  });
}

export function useDeletePredictionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePrediction,
    onSuccess: async (_data, predictionId) => {
      await queryClient.invalidateQueries({
        queryKey: predictionsKeys.all,
      });
      queryClient.removeQueries({
        queryKey: predictionsKeys.detail(predictionId),
      });
    },
  });
}

export function useExportPredictionsMutation() {
  return useMutation({
    mutationFn: exportPredictions,
  });
}

export function useModelsQuery() {
  return useQuery({
    queryKey: modelsKeys.list(),
    queryFn: getModels,
    staleTime: 10 * 60 * 1000,
  });
}
