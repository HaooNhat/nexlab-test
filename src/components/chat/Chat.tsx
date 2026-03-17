import { cn } from "@/lib/utils";
import { useChatStore } from "@/store/chatStore";
import { motion } from "motion/react";
import { useEffect } from "react";
import { ChatSearch } from "./ChatSearch";
import { ChatView } from "./ChatView";

interface ChatProps {
  className?: string;
}

export const Chat = ({ className }: ChatProps) => {
  const initializeWithMockData = useChatStore((s) => s.initializeWithMockData);

  useEffect(() => {
    const hasData = localStorage.getItem("chat-storage");
    if (!hasData) {
      initializeWithMockData();
    }
  }, [initializeWithMockData]);

  return (
    <div className={cn("flex flex-col md:px-4 lg:px-8 xl:p-x12", className)}>
      <motion.h1
        layout="position"
        className="h-(--chat-title-height) text-start content-center text-3xl font-semibold"
      >
        Chat
      </motion.h1>
      <div className="w-full h-full flex gap-2 flex-1 items-center justify-center">
        <ChatSearch className="flex-2/5 h-(--chat-content-height)" />
        <ChatView className="flex-3/5 h-(--chat-content-height)" />
      </div>
    </div>
  );
};
