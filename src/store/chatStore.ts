import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "./userStore";

const CHAT_LOCAL_STORE_KEY = "chat-storage";

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: number;
  isOwn: boolean;
  status?: "sending" | "sent" | "delivered" | "seen" | "failed";
}

export interface Conversation {
  id: string;
  chatHistoryId: string;
  sendTo: User;
  lastestMessage: Message;
  unreadCount: number;
  conversationNickName: string;
}

interface ChatHistory {
  id: string;
  userId: string;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  activeConversationId: string | null;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;

  // Conversation actions
  setConversations: (conversations: Conversation[]) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (
    conversationId: string,
    updates: Partial<Conversation>,
  ) => void;
  deleteConversation: (conversationId: string) => void;
  setActiveConversation: (conversationId: string | null) => void;
  markAsRead: (conversationId: string) => void;

  // Message actions
  setMessages: (conversationId: string, messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, updates: Partial<Message>) => void;
  sendMessage: (
    conversationId: string,
    text: string,
    senderId: string,
  ) => Promise<Message>;

  // Search actions
  setSearch: (query: string) => void;
  clearSearch: () => void;

  // Computed getters
  getActiveConversation: () => Conversation | null;
  getActiveMessages: () => Message[];
  getFilteredConversations: () => Conversation[];

  // Utilities
  initializeWithMockData: () => void;
  reset: () => void;
}

export const useChatStore = create<ChatHistory>()(
  persist(
    (set, get) => ({
      id: "chat-history-1",
      userId: "current-user",
      conversations: [],
      messages: {},
      activeConversationId: null,
      searchQuery: "",
      isLoading: false,
      error: null,

      // CONVERSATIONS
      setConversations: (conversations: Conversation[]) => {
        set({ conversations });
      },

      addConversation: (conversation: Conversation) => {
        set((state) => ({
          conversations: [conversation, ...state.conversations],
        }));
      },

      updateConversation: (
        conversationId: string,
        updates: Partial<Conversation>,
      ) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, ...updates } : conv,
          ),
        }));
      },

      deleteConversation: (conversationId: string) => {
        set((state) => {
          const newMessages = { ...state.messages };
          delete newMessages[conversationId];

          return {
            conversations: state.conversations.filter(
              (c) => c.id !== conversationId,
            ),
            messages: newMessages,
            activeConversationId:
              state.activeConversationId === conversationId
                ? null
                : state.activeConversationId,
          };
        });
      },

      setActiveConversation: (conversationId: string | null) => {
        set({ activeConversationId: conversationId });
        if (conversationId) {
          get().markAsRead(conversationId);
        }
      },

      markAsRead: (conversationId: string) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv,
          ),
        }));
      },

      // MESSAGES
      setMessages: (conversationId: string, messages: Message[]) => {
        set((state) => ({
          messages: {
            ...state.messages,
            [conversationId]: messages,
          },
        }));
      },

      addMessage: (message: Message) => {
        set((state) => {
          const conversationMessages =
            state.messages[message.conversationId] || [];

          return {
            messages: {
              ...state.messages,
              [message.conversationId]: [...conversationMessages, message],
            },

            conversations: state.conversations.map((conv) =>
              conv.id === message.conversationId
                ? {
                    ...conv,
                    lastestMessage: message,
                    unreadCount: message.isOwn
                      ? conv.unreadCount
                      : conv.unreadCount + 1,
                  }
                : conv,
            ),
          };
        });
      },

      updateMessage: (messageId: string, updates: Partial<Message>) => {
        set((state) => {
          const newMessages = { ...state.messages };

          for (const conversationId in newMessages) {
            newMessages[conversationId] = newMessages[conversationId].map(
              (msg) => (msg.id === messageId ? { ...msg, ...updates } : msg),
            );
          }

          return { messages: newMessages };
        });
      },

      sendMessage: async (
        conversationId: string,
        text: string,
        senderId: string,
      ): Promise<Message> => {
        const newMessage: Message = {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
          conversationId,
          senderId,
          text: text.trim(),
          timestamp: Date.now(),
          isOwn: true,
          status: "sending",
        };

        get().addMessage(newMessage);

        // Simulate API call
        try {
          await new Promise((resolve) => setTimeout(resolve, 500));

          get().updateMessage(newMessage.id, { status: "sent" });

          return newMessage;
        } catch (error) {
          get().updateMessage(newMessage.id, { status: "failed" });
          throw error;
        }
      },

      // SEARCH

      setSearch: (query: string) => {
        set({ searchQuery: query });
      },

      clearSearch: () => {
        set({ searchQuery: "" });
      },

      // GETTERS

      getActiveConversation: () => {
        const { conversations, activeConversationId } = get();
        if (!activeConversationId) return null;
        return conversations.find((c) => c.id === activeConversationId) || null;
      },

      getActiveMessages: () => {
        const { messages, activeConversationId } = get();
        if (!activeConversationId) return [];
        return messages[activeConversationId] || [];
      },

      getConversationById: (id: string) => {
        const { conversations } = get();
        return conversations.find((c) => c.id === id) || null;
      },

      getFilteredConversations: () => {
        const { conversations, searchQuery } = get();
        if (!searchQuery.trim()) {
          return [...conversations].sort((a, b) => {
            return b.lastestMessage.timestamp - a.lastestMessage.timestamp;
          });
        }

        const query = searchQuery.toLowerCase();
        return conversations
          .filter(
            (conv) =>
              conv.sendTo.name.toLowerCase().includes(query) ||
              conv.lastestMessage.text.toLowerCase().includes(query) ||
              conv.conversationNickName?.toLowerCase().includes(query),
          )
          .sort((a, b) => {
            return b.lastestMessage.timestamp - a.lastestMessage.timestamp;
          });
      },

      // UTILITY ACTIONS

      initializeWithMockData: () => {
        import("../mock/conversations").then((module) => {
          const conversations = module.generateMockConversations();
          set({ conversations });
        });

        import("../mock/messages").then((module) => {
          const messages = module.generateMockMessages();
          set({ messages });
        });

        // Set first conversation as active
        const firstConv = get().conversations[0];
        if (firstConv) {
          set({ activeConversationId: firstConv.id });
        }
      },

      reset: () => {
        set({
          conversations: [],
          messages: {},
          activeConversationId: null,
          searchQuery: "",
          isLoading: false,
          error: null,
        });
      },
    }),
    {
      name: CHAT_LOCAL_STORE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        conversations: state.conversations,
        messages: state.messages,
        activeConversationId: state.activeConversationId,
      }),
    },
  ),
);
