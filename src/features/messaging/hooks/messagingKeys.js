export const messagingKeys = {
  all: ["messaging"],
  conversations: () => [...messagingKeys.all, "conversations"],
  messages: (convId) => [...messagingKeys.all, "conversations", convId, "messages"],
  unreadCount: () => [...messagingKeys.all, "unread-count"],
};
