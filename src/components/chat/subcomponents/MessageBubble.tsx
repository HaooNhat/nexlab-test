import { motion } from "motion/react";
import { cn } from "../../../lib/utils";
import type { Message } from "../../../store/chatStore";
import type { User } from "../../../store/userStore";

export function MessageBubble({
  message,
  sendTo,
  position,
}: {
  message: Message;
  sendTo: User;
  position: {
    isFirst: boolean;
    isLast: boolean;
    showTimestamp: boolean;
  };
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
        {/* Render avatar on the target side */}
        {!message.isOwn && (
          <div className="flex-shrink-0">
            <img
              src={sendTo.avatar}
              alt={sendTo.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        )}

        <motion.div
          layout="position"
          className={cn(
            "flex flex-col",
            message.isOwn ? "items-end" : "items-start",
          )}
        >
          <div
            className={cn(
              "px-4 py-2 rounded-2xl max-w-md break-words",
              message.isOwn
                ? "bg-blue-500 text-white"
                : "bg-gray-300 text-gray-800",

              message.isOwn && !position.isFirst && "rounded-tr-sm",
              message.isOwn && !position.isLast && "rounded-br-sm",

              !message.isOwn && !position.isFirst && "rounded-tl-sm",
              !message.isOwn && !position.isLast && "rounded-bl-sm",
            )}
          >
            <p className="text-sm leading-relaxed">{message.text}</p>
          </div>
          {position.showTimestamp && (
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
          )}
        </motion.div>
      </div>
    </div>
  );
}
