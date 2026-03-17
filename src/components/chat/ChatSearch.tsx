import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chatStore";
import { Search } from "lucide-react";
import { useShallow } from "zustand/shallow";
import { ConversationPreview } from "./subcomponents/ConversationPreview";

export function ChatSearch({ className }: { className?: string }) {
  const searchQuery = useChatStore((s) => s.searchQuery);
  const setSearch = useChatStore((s) => s.setSearch);
  const filteredConversations = useChatStore(
    useShallow((s) => s.getFilteredConversations()),
  );
  const activeConversationId = useChatStore((s) => s.activeConversationId);
  const setActiveConversation = useChatStore((s) => s.setActiveConversation);

  return (
    <div className={cn("flex flex-col space-y-4", className)}>
      {/* Search Input */}
      <div className="relative h-12 text-gray-500 focus-within:text-black">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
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
