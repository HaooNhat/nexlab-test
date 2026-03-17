import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useChatStore } from "@/store/chatStore";
import { useUserStore } from "@/store/userStore";
import { Paperclip, Send, Smile } from "lucide-react";
import { useState, type RefObject } from "react";

export function MessageInput({
  conversationId,
  inputRef,
}: {
  conversationId: string;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const sendMessage = useChatStore((s) => s.sendMessage);
  const user = useUserStore((s) => s.user);

  const handleSend = async () => {
    if (!input.trim() || !user || isSending) return;

    setIsSending(true);
    // const sendingInput = input;

    setInput("");
    try {
      await sendMessage(conversationId, input, user.id);
      inputRef.current?.focus();
    } catch (error) {
      console.error("Failed to send message:", error);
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
        <Button
          type="button"
          variant={"ghost"}
          aria-label="Add emoji"
          className="w-9 h-9 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Smile className="w-5 h-5 text-gray-500" />
        </Button>

        <Input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          aria-label="Type your message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => handleKeyPress(e)}
          className="flex-1 px-4 py-2 rounded-full text-sm focus-visible:ring-1 focus-visible:border-blue-400 focus-visible:ring-blue-400 transition-all"
        />

        <Button
          type="button"
          variant={"ghost"}
          aria-label="Attach file"
          className="w-9 h-9 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Paperclip className="w-5 h-5 text-gray-500" />
        </Button>

        <Button
          onClick={handleSend}
          disabled={!input.trim() || isSending}
          aria-label="Send message"
          type="button"
          className="w-9 h-9 flex items-center justify-center bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          <Send className="-ml-0.5 text-white" />
        </Button>
      </div>
    </div>
  );
}
