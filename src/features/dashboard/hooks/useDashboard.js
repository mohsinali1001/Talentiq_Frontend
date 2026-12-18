import { useQuery } from "@tanstack/react-query";
import { getCareerReadiness } from "../api/dashboard.api";
import { dashboardKeys } from "./dashboardKeys";

export function useCareerReadinessQuery(options = {}) {
  return useQuery({
    queryKey: dashboardKeys.readiness(),
    queryFn: getCareerReadiness,
    ...options,
  });
}
