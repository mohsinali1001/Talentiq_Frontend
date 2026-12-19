import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getConversationMessages,
  getConversations,
  getUnreadMessageCount,
  markConversationRead,
  sendMessage,
  startOrGetConversation,
} from "../api/messaging.api";
import { messagingKeys } from "./messagingKeys";

export function useConversationsQuery(options = {}) {
  return useQuery({
    queryKey: messagingKeys.conversations(),
    queryFn: getConversations,
    ...options,
  });
}

export function useConversationMessagesQuery(convId, options = {}) {
  return useQuery({
    queryKey: messagingKeys.messages(convId),
    queryFn: () => getConversationMessages(convId),
    enabled: Boolean(convId),
    ...options,
  });
}

export function useUnreadMessageCountQuery(options = {}) {
  return useQuery({
    queryKey: messagingKeys.unreadCount(),
    queryFn: getUnreadMessageCount,
    ...options,
  });
}

export function useStartConversationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startOrGetConversation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: messagingKeys.conversations() });
    },
  });
}

export function useSendMessageMutation(convId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => sendMessage(convId, payload),
    onSuccess: () => {
      if (convId) {
        queryClient.invalidateQueries({
          queryKey: messagingKeys.messages(convId),
        });
      }
      queryClient.invalidateQueries({ queryKey: messagingKeys.conversations() });
      queryClient.invalidateQueries({ queryKey: messagingKeys.unreadCount() });
    },
  });
}

export function useMarkConversationReadMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markConversationRead,
    onSuccess: (_data, convId) => {
      if (convId) {
        queryClient.invalidateQueries({
          queryKey: messagingKeys.messages(convId),
        });
      }
      queryClient.invalidateQueries({ queryKey: messagingKeys.unreadCount() });
    },
  });
}
