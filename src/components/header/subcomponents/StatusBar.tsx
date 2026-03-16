import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../../../lib/utils";
import { useUserStore } from "../../../store/userStore";

const statuses = ["sale", "buy"] as const;

export function StatusBar() {
  const userStatus = useUserStore((s) => s.user?.status) ?? "away";
  const setUserStatus = useUserStore((s) => s.setUserStatus);

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <motion.div layout="position" ref={ref} className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 font-bold px-4 py-1 hover:ring-1 border-gray-500 bg-gray-100 rounded-2xl cursor-pointer"
        >
          Status: {userStatus[0].toUpperCase() + userStatus.slice(1)}
          <FontAwesomeIcon icon={faCaretDown} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 rounded-lg border bg-white shadow-lg">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => {
                  setUserStatus(status);
                  setOpen(false);
                }}
                className={cn(
                  "block w-full text-left px-4 py-2 hover:bg-gray-100",
                  status === userStatus && "font-semibold bg-gray-50",
                )}
              >
                {status[0].toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </>
  );
}
