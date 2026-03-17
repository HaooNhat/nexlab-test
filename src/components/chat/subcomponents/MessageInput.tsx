import {
  faPaperclip,
  faPaperPlane,
  faSmile,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, type RefObject } from "react";
import { useChatStore } from "../../../store/chatStore";
import { useUserStore } from "../../../store/userStore";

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
          aria-label="Add emoji"
          type="button"
          className="w-9 h-9 p-2 hover:bg-gray-100 rounded-full transition-colors"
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
          aria-label="Attach file"
          type="button"
          className="w-9 h-9 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <FontAwesomeIcon
            icon={faPaperclip}
            className="w-5 h-5 text-gray-500"
          />
        </button>

        <button
          onClick={handleSend}
          disabled={!input.trim() || isSending}
          aria-label="Send message"
          type="button"
          className="w-9 h-9 flex items-center justify-center bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          <FontAwesomeIcon icon={faPaperPlane} className="-ml-0.5 text-white" />
        </button>
      </div>
    </div>
  );
}
