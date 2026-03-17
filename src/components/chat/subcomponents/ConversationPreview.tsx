import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/store/chatStore";

export function ConversationPreview({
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
      <div>
        <Avatar className="size-12 after:border-none">
          <AvatarImage src={conversation.sendTo.avatar} />
          <AvatarFallback>{conversation.sendTo.name}</AvatarFallback>
        </Avatar>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-bold text-gray-900 text-sm truncate">
            {conversation.sendTo.name}
          </span>
          <span className="text-xs text-gray-400 shrink-0">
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
