import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Notification {
  id: string;
  text: string;
}

export function Notifications() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const notifications: Notification[] = [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div layout="position" ref={ref} className="relative">
      <Button
        variant={"ghost"}
        onClick={() => setOpen((prev) => !prev)}
        className="size-9 rounded-full"
      >
        <Bell className={cn("size-5", open && "fill-black")} />
      </Button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-lg border bg-white shadow-lg">
          <div className="px-4 py-2 font-semibold border-b">Notifications</div>

          {notifications.length === 0 ? (
            <div className="px-4 py-3 text-sm text-gray-500">
              No notifications
            </div>
          ) : (
            <ul>
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                >
                  {n.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </motion.div>
  );
}
