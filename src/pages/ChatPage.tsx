import { LayoutGroup, motion } from "motion/react";
import { Chat } from "../components/chat/Chat";
import { Header } from "../components/header/Header";
import { Sidebar } from "../components/sidebar/Sidebar";

export default function ChatPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <LayoutGroup>
        <Sidebar className="flex-1/6 h-screen" />
        <motion.main layout className="flex-5/6 h-screen flex flex-col">
          <Header />
          <Chat className="flex-1" />
        </motion.main>
      </LayoutGroup>
    </div>
  );
}
