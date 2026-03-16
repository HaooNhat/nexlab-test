import { faBell as faBellLight } from "@fortawesome/free-regular-svg-icons";
import { faBell as faBellDark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Notification = {
  id: string;
  text: string;
};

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
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-10 h-10 p-2 rounded-full hover:bg-gray-100 flex items-center justify-center"
      >
        <FontAwesomeIcon icon={open ? faBellDark : faBellLight} />
      </button>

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
