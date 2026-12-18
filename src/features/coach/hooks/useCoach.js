import { useMutation } from "@tanstack/react-query";
import { improveResumeBullet, sendCoachMessage } from "../api/coach.api";

export function useImproveBulletMutation() {
  return useMutation({
    mutationFn: improveResumeBullet,
  });
}

export function useCoachChatMutation() {
  return useMutation({
    mutationFn: sendCoachMessage,
  });
}
