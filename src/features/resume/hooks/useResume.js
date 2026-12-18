import { useMutation } from "@tanstack/react-query";
import {
  parseResumePdf,
  parseResumeText,
  scoreResume,
} from "../api/resume.api";

export function useParseResumePdfMutation() {
  return useMutation({
    mutationFn: parseResumePdf,
  });
}

export function useParseResumeTextMutation() {
  return useMutation({
    mutationFn: parseResumeText,
  });
}

export function useScoreResumeMutation() {
  return useMutation({
    mutationFn: scoreResume,
  });
}
