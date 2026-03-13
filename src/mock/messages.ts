import type { Message } from "../store/chatStore";

export const generateMockMessages = (): Record<string, Message[]> => {
  const now = Date.now();

  return {
    "conv-4": [
      {
        id: "msg-1",
        conversationId: "conv-4",
        senderId: "user-4",
        text: "We invite you at our office for visit",
        timestamp: now - 1000 * 60 * 60 * 5,
        isOwn: false,
        status: "seen",
      },
      {
        id: "msg-2",
        conversationId: "conv-4",
        senderId: "current-user",
        text: "I'd like dream come true thank you so much",
        timestamp: now - 1000 * 60 * 25,
        isOwn: true,
        status: "delivered",
      },
      {
        id: "msg-3",
        conversationId: "conv-4",
        senderId: "user-4",
        text: "Welcome",
        timestamp: now - 1000 * 60 * 5,
        isOwn: false,
        status: "sent",
      },
    ],

    "conv-1": [
      {
        id: "msg-4",
        conversationId: "conv-1",
        senderId: "user-1",
        text: "What time works for you?",
        timestamp: now - 1000 * 60 * 60 * 24 * 2,
        isOwn: false,
        status: "seen",
      },
      {
        id: "msg-5",
        conversationId: "conv-1",
        senderId: "current-user",
        text: "Sure 8 pm",
        timestamp: now - 1000 * 60 * 60 * 3,
        isOwn: true,
        status: "delivered",
      },
    ],

    "conv-2": [
      {
        id: "msg-6",
        conversationId: "conv-2",
        senderId: "user-2",
        text: "Check out this early prototype",
        timestamp: now - 1000 * 60 * 60 * 24 * 7,
        isOwn: false,
        status: "seen",
      },
      {
        id: "msg-7",
        conversationId: "conv-2",
        senderId: "current-user",
        text: "Looks great! When can we discuss?",
        timestamp: now - 1000 * 60 * 60 * 6,
        isOwn: true,
        status: "delivered",
      },
    ],

    "conv-3": [
      {
        id: "msg-8",
        conversationId: "conv-3",
        senderId: "user-3",
        text: "I have a new project for you",
        timestamp: now - 1000 * 60 * 60 * 24 * 30,
        isOwn: false,
        status: "seen",
      },
    ],
  };
};
