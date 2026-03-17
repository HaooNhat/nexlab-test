import type { Conversation, Message } from "../store/chatStore";
import type { User } from "../store/userStore";

export const generateMockConversations = (): Conversation[] => {
  const now = Date.now();

  const createMessage = (
    id: string,
    convId: string,
    senderId: string,
    text: string,
    timestamp: number,
    isOwn: boolean,
  ): Message => ({
    id,
    conversationId: convId,
    senderId,
    text,
    timestamp,
    isOwn,
    status: "delivered",
  });

  const createUser = (id: string, name: string, seed: string): User => ({
    id,
    name,
    avatar: `https://api.dicebear.com/9.x/toon-head/svg?seed=${seed}`,
    status: "buy",
  });

  return [
    {
      id: "conv-1",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-1", "Hurin omar", "Hurin"),
      lastestMessage: createMessage(
        "msg-conv1-last",
        "conv-1",
        "user-1",
        "Sure 8 pm",
        now - 1000 * 60 * 5,
        true,
      ),
      unreadCount: 0,
      conversationNickName: "Sunset Villa",
    },
    {
      id: "conv-2",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-2", "Iftikhar Sheikh", "Iftikhar"),
      lastestMessage: createMessage(
        "msg-conv2-last",
        "conv-2",
        "user-2",
        "early prototype of product",
        now - 1000 * 60 * 25,
        true,
      ),
      unreadCount: 0,
      conversationNickName: "Ocean View",
    },
    {
      id: "conv-3",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-3", "Victor Eitren", "Victor"),
      lastestMessage: createMessage(
        "msg-conv3-last",
        "conv-3",
        "user-3",
        "New Project for you",
        now - 1000 * 60 * 60 * 3,
        false,
      ),
      unreadCount: 1,
      conversationNickName: "Downtown Loft",
    },
    {
      id: "conv-4",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-4", "Mali", "Mali"),
      lastestMessage: createMessage(
        "msg-conv4-last",
        "conv-4",
        "user-4",
        "Welcome",
        now - 1000 * 60 * 60 * 6,
        false,
      ),
      unreadCount: 0,
      conversationNickName: "Gold Coast - Mali",
    },
    {
      id: "conv-5",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-5", "Jony Ive", "Jony"),
      lastestMessage: createMessage(
        "msg-conv5-last",
        "conv-5",
        "user-5",
        "Hey",
        now - 1000 * 60 * 60 * 24 * 2,
        false,
      ),
      unreadCount: 0,
      conversationNickName: "Modern House",
    },
    {
      id: "conv-6",
      chatHistoryId: "chat-history-1",
      sendTo: createUser("user-6", "Aravtu zakia", "Aravtu"),
      lastestMessage: createMessage(
        "msg-conv6-last",
        "conv-6",
        "user-6",
        "are you there?",
        now - 1000 * 60 * 60 * 24 * 30,
        false,
      ),
      unreadCount: 0,
      conversationNickName: "City Apartment",
    },
  ];
};
