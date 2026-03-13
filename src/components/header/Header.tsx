import { faBell as faBellLight } from "@fortawesome/free-regular-svg-icons";
import { faBell as faBellDark } from "@fortawesome/free-solid-svg-icons";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cn } from "../../lib/utils";
import { useUserStore } from "../../store/userStore";
import { useEffect, useRef, useState } from "react";

type HeaderProps = { className?: string };

const statuses = ["sale", "buy"] as const;

export const Header = ({ className }: HeaderProps) => {
  return (
    <div
      className={cn(
        "w-full h-16 flex items-center justify-end gap-12 px-20",
        className,
      )}
    >
      <StatusBar />

      <Notifications />
    </div>
  );
};

function StatusBar() {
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
      <div ref={ref} className="relative">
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
      </div>
    </>
  );
}

type Notification = {
  id: string;
  text: string;
};

function Notifications() {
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
    <div ref={ref} className="relative">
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
    </div>
  );
}
