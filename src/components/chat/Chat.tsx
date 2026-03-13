import {
  faMagnifyingGlass,
  faPaperclip,
  faPaperPlane,
  faSmile,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/shallow";
import { cn } from "../../lib/utils";
import {
  useChatStore,
  type Conversation,
  type Message,
} from "../../store/chatStore";
import { useUserStore, type User } from "../../store/userStore";

type ChatProps = {
  className?: string;
};

export const Chat = ({ className }: ChatProps) => {
  const initializeWithMockData = useChatStore((s) => s.initializeWithMockData);

  useEffect(() => {
    const hasData = localStorage.getItem("chat-storage");
    if (!hasData) {
      initializeWithMockData();
    }
  }, [initializeWithMockData]);

  return (
    <div
      className={cn(
        "flex flex-col p-2 md:px-4 lg:px-8 xl:p-x12 space-y-2",
        className,
      )}
    >
      <h1 className="text-2xl font-bold">Chat</h1>
      <div className="w-full h-full flex gap-2 flex-1">
        <ChatSearch className="flex-2/5" />
        <ChatView className="flex-3/5" />
      </div>
    </div>
  );
};

function ChatSearch({ className }: { className?: string }) {
  const searchQuery = useChatStore((s) => s.searchQuery);
  const setSearch = useChatStore((s) => s.setSearch);
  const filteredConversations = useChatStore(
    useShallow((s) => s.getFilteredConversations()),
  );
  const activeConversationId = useChatStore((s) => s.activeConversationId);
  const setActiveConversation = useChatStore((s) => s.setActiveConversation);

  return (
    <div className={cn("flex flex-col h-full space-y-4", className)}>
      {/* Search Input */}
      <div className="relative h-12 text-gray-500 focus-within:text-black">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
        />
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 border-b focus:border-none shadow-sm"
          aria-label="Search conversations"
        />
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto overflow-x-visible space-y-2 p-4 pl-6">
        {filteredConversations.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            {searchQuery ? "No conversations found" : "No conversations yet"}
          </div>
        ) : (
          filteredConversations.map((conversation) => (
            <ConversationPreview
              key={conversation.id}
              conversation={conversation}
              isActive={conversation.id === activeConversationId}
              onClick={() => setActiveConversation(conversation.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function ConversationPreview({
  conversation,
  isActive,
  onClick,
}: {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}) {
  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 30) return `${diffDays}d`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full bg-white p-3 rounded-lg flex items-center gap-3 transition-all hover:bg-gray-100 hover:ring-2 hover:ring-blue-400 hover:scale-105",
        isActive && "ring-2 ring-blue-400",
      )}
      aria-label={`Chat with ${conversation.sendTo.name}`}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <img
          src={conversation.sendTo.avatar}
          alt={conversation.sendTo.name}
          className="w-12 h-12 rounded-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-gray-900 text-sm truncate">
            {conversation.sendTo.name}
          </span>
          <span className="text-xs text-gray-400 flex-shrink-0">
            {formatTimestamp(conversation.lastestMessage.timestamp)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-sm text-gray-500 truncate flex-1">
            {conversation.lastestMessage.text.slice(0, 50)}
          </p>
          {conversation.lastestMessage.status && (
            <span className="text-xs text-gray-400">
              {conversation.lastestMessage.status === "delivered" && "✓✓"}
              {conversation.lastestMessage.status === "sent" && "✓"}
              {conversation.lastestMessage.status === "sending" && "⋯"}
            </span>
          )}
          {conversation.unreadCount > 0 && (
            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {conversation.unreadCount}
              </span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}

function ChatView({ className }: { className?: string }) {
  const activeConversation = useChatStore(
    useShallow((s) => s.getActiveConversation()),
  );
  const activeMessages = useChatStore(useShallow((s) => s.getActiveMessages()));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages]);

  if (!activeConversation) {
    return (
      <div
        className={cn(
          "flex items-center justify-center flex-1 bg-gray-50 rounded-lg",
          className,
        )}
      >
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="w-10 h-10 text-gray-400"
            />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No conversation selected
          </h3>
          <p className="text-gray-500">
            Choose a conversation from the list to start chatting
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-gray-00 rounded-lg shadow",
        className,
      )}
    >
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
        <img
          src={activeConversation.sendTo.avatar}
          alt={activeConversation.sendTo.name}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <h2 className="font-bold text-gray-900">
            {activeConversation.conversationNickName}
          </h2>
          <p className="text-sm text-gray-500">
            From: {activeConversation.sendTo.name}
          </p>
        </div>
        {activeConversation.sendTo.status && (
          <div
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium",
              activeConversation.sendTo.status === "sale" &&
                "bg-green-100 text-green-700",
              activeConversation.sendTo.status === "buy" &&
                "bg-gray-100 text-gray-700",
              // activeConversation.sendTo.status === "away" &&
              //   "bg-yellow-100 text-yellow-700",
            )}
          >
            {activeConversation.sendTo.status}
          </div>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {activeMessages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          activeMessages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              sendTo={activeConversation.sendTo}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Action button */}
      <div className="px-8 py-1 flex items-center gap-3 border-t border-blue-200/50">
        <button className="px-6 py-2 text-sm bg-white font-semibold text-gray-700 hover:bg-blue-300 rounded-xl transition-colors">
          REQUEST VISIT
        </button>
        <button className="px-6 py-2 text-sm bg-white font-semibold text-gray-700 hover:bg-blue-300 rounded-xl transition-colors">
          MAKE OFFER
        </button>
      </div>

      <MessageInput conversationId={activeConversation.id} />
    </div>
  );
}

function MessageBubble({
  message,
  sendTo,
  // position = "mid",
}: {
  message: Message;
  sendTo: User;
  // position?: "first" | "mid" | "last";
}) {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={cn(
        "flex items-end gap-2",
        message.isOwn ? "flex-row-reverse" : "flex-row",
      )}
    >
      <div className={cn("flex flex-row items-start justify-center")}>
        {!message.isOwn && (
          <div className="flex-shrink-0">
            <img
              src={sendTo.avatar}
              alt={sendTo.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        )}
        <div
          className={cn(
            "flex flex-col",
            message.isOwn ? "items-end" : "items-start",
          )}
        >
          <div
            className={cn(
              "px-4 py-2 rounded-2xl max-w-md break-words",
              message.isOwn
                ? "bg-blue-500 text-white rounded-br-sm"
                : "bg-gray-300 text-gray-800 rounded-bl-sm",
              // position === "first"
              //   ? message.isOwn
              //     ? "rounded-br-sm"
              //     : " rounded-bl-sm"
              //   : "",
              // position === "mid" && "",
              // position === "last"
              //   ? message.isOwn
              //     ? "rounded-tr-sm"
              //     : "rounded-tl-sm"
              //   : "",
            )}
          >
            <p className="text-sm leading-relaxed">{message.text}</p>
          </div>
          <div className="flex items-center gap-2 mt-1 px-1">
            <span className="text-xs text-gray-400">
              {formatTime(message.timestamp)}
            </span>
            {message.status && message.isOwn && (
              <span className="text-xs text-gray-400">
                {message.status === "sending" && "sending"}
                {message.status === "sent" && "sent"}
                {message.status === "delivered" && "delivered"}
                {message.status === "seen" && "seen"}
                {message.status === "failed" && "failed"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageInput({ conversationId }: { conversationId: string }) {
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const sendMessage = useChatStore((s) => s.sendMessage);
  const user = useUserStore((s) => s.user);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim() || !user || isSending) return;

    setIsSending(true);
    try {
      await sendMessage(conversationId, input, user.id);
      setInput("");
      inputRef.current?.focus();
    } catch (error) {
      console.error("Failed to send message:", error);
      // Optionally show error toast
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-6 py-4 border-t border-gray-200">
      <div className="bg-white px-2 py-1 rounded-lg flex items-center gap-3">
        <button
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Add emoji"
          type="button"
        >
          <FontAwesomeIcon icon={faSmile} className="w-5 h-5 text-gray-500" />
        </button>

        <input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => handleKeyPress(e)}
          disabled={isSending}
          className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all disabled:opacity-50"
          aria-label="Type your message"
        />

        <button
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Attach file"
          type="button"
        >
          <FontAwesomeIcon
            icon={faPaperclip}
            className="w-5 h-5 text-gray-500"
          />
        </button>

        <button
          onClick={handleSend}
          disabled={!input.trim() || isSending}
          className="w-10 h-10 flex items-center justify-center bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-full transition-all shadow-lg hover:shadow-xl"
          aria-label="Send message"
          type="button"
        >
          <FontAwesomeIcon icon={faPaperPlane} className="-ml-0.5 text-white" />
        </button>
      </div>
    </div>
  );
}
