import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chatStore";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useShallow } from "zustand/shallow";
import { MessageBubble } from "./subcomponents/MessageBubble";
import { MessageInput } from "./subcomponents/MessageInput";

export function ChatView({ className }: { className?: string }) {
  const activeConversation = useChatStore(
    useShallow((s) => s.getActiveConversation()),
  );
  const activeMessages = useChatStore(useShallow((s) => s.getActiveMessages()));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const focusChatInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    function clearInputFocus(e: KeyboardEvent) {
      if (inputRef.current) {
        if (e.key === "Escape") {
          inputRef.current?.blur();
        }
      }
    }

    document.addEventListener("keypress", clearInputFocus);
    return () => {
      document.removeEventListener("keypress", clearInputFocus);
    };
  }, []);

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
            <Search className="w-10 h-10 text-gray-400" />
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
        "flex flex-col h-(--chat-content-height) bg-gray-00 rounded-lg shadow",
        className,
      )}
    >
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
        <Avatar className="w-10 h-10 rounded-full">
          <AvatarImage src={activeConversation.sendTo.avatar} />
          <AvatarFallback>{activeConversation.sendTo.name}</AvatarFallback>
          {activeConversation.sendTo.status === "buy" && (
            <AvatarBadge className="bg-green-600 dark:bg-green-800"></AvatarBadge>
          )}
        </Avatar>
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
      <div
        onClick={() => {
          focusChatInput();
        }}
        className="flex-1 overflow-y-auto p-4 space-y-0.5"
      >
        {activeMessages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          activeMessages.map((message, i) => {
            const prev = activeMessages[i - 1];
            const next = activeMessages[i + 1];

            const isFirst = !prev || prev.isOwn !== message.isOwn;
            const isLast = !next || next.isOwn !== message.isOwn;

            const TIME_DIFF = 1000 * 60 * 5;
            // Check if the timestamp diff is less than 5 mins
            const showTimestamp =
              isLast ||
              (next && next.timestamp - message.timestamp > TIME_DIFF) ||
              (next && next.status !== message.status);

            return (
              <MessageBubble
                key={message.id}
                message={message}
                sendTo={activeConversation.sendTo}
                position={{ isFirst, isLast, showTimestamp }}
              />
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Action button */}
      <div className="px-8 py-1 flex items-center gap-3 border-t border-blue-200/50">
        <motion.button
          layout="position"
          className="px-6 py-2 text-sm bg-white font-semibold text-gray-700 hover:bg-blue-300 rounded-xl transition-colors"
        >
          REQUEST VISIT
        </motion.button>
        <motion.button
          layout="position"
          className="px-6 py-2 text-sm bg-white font-semibold text-gray-700 hover:bg-blue-300 rounded-xl transition-colors"
        >
          MAKE OFFER
        </motion.button>
      </div>

      <MessageInput
        conversationId={activeConversation.id}
        inputRef={inputRef}
      />
    </div>
  );
}
