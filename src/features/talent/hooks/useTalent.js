import { useQuery } from "@tanstack/react-query";
import { getTalentDirectory } from "../api/talent.api";
import { talentKeys } from "./talentKeys";

export function useTalentDirectoryQuery(q = "", options = {}) {
  return useQuery({
    queryKey: talentKeys.directory(q),
    queryFn: () => getTalentDirectory(q),
    ...options,
  });
}
