import {
  faCalendar,
  faFile,
  faHouse,
  faMessage,
} from "@fortawesome/free-regular-svg-icons";
import { faAngleDown, faGear, faTag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "../../lib/utils";
import { useUserStore } from "../../store/userStore";

type SidebarProps = { className?: string };

export function Sidebar({ className }: SidebarProps) {
  // const [open, setOpen] = useState<boolean>(true);

  return (
    <nav
      className={cn(
        "bg-gray-300 flex flex-col gap-3 min-w-[150px] max-w-[300px]",
        className,
      )}
    >
      <UserInformation />

      <NavigationMenu />
    </nav>
  );
}

function UserInformation() {
  const user = useUserStore((s) => s.user);

  return (
    <>
      <div className="flex flex-col gap-4 items-center justify-center p-8">
        <img
          src={user?.avatar}
          alt={user?.name ?? "User avatar"}
          className="w-16 aspect-square rounded-full ring-4 ring-white"
        />
        <div className="flex gap-2 items-center justify-center rounded-2xl hover:bg-gray-200 hover:ring-1 px-2 py-1">
          <p className="text-base font-bold">{user?.name}</p>
          <FontAwesomeIcon icon={faAngleDown} className="text-base" />
        </div>
      </div>
    </>
  );
}

function NavigationMenu() {
  const [activeItem, setActiveItem] = useState("chat");

  const menuItems = [
    {
      id: "properties",
      icon: faHouse,
      label: "PROPERTIES",
    },
    { id: "chat", icon: faMessage, label: "CHAT" },
    {
      id: "calendar",
      icon: faCalendar,
      label: "CALENDAR",
    },
    { id: "offers", icon: faTag, label: "OFFERS" },
    {
      id: "documents",
      icon: faFile,
      label: "DOCUMENTS",
    },
    {
      id: "settings",
      icon: faGear,
      label: "SETTINGS",
    },
  ];

  const handleClick = (id: string) => {
    setActiveItem(id);
  };

  return (
    <>
      <div className="flex flex-col gap-3">
        {menuItems.map((i) => {
          const isActive = i.id === activeItem;
          return (
            <button
              key={i.id}
              onClick={() => {
                handleClick(i.id);
              }}
              className={cn(
                "flex gap-2 md:gap-3 lg:gap-4 items-center justify-start px-1 py-4 md:px-4 relative cursor-pointer hover:bg-gray-200 transition-colors duration-150",
                isActive && "text-blue-500",
              )}
            >
              <div className="w-7 text-lg">
                <FontAwesomeIcon icon={i.icon} />
              </div>
              <p className="font-bold">{i.label}</p>
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute left-0 bg-blue-500 rounded-r-2xl z-10 w-1 h-7/10"
                ></motion.div>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
