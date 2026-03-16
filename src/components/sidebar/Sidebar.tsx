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
  const [open, setOpen] = useState<boolean>(true);

  // For animating text
  const [layoutDone, setLayoutDone] = useState<boolean>(true);

  const handleOpen = (value: boolean) => {
    setOpen(value);
    setLayoutDone(false);
  };

  return (
    <motion.nav
      layout
      onLayoutAnimationComplete={() => setLayoutDone(true)}
      className={cn(
        "bg-gray-300 flex flex-col gap-3",
        open ? "min-w-[150px] max-w-[300px]" : "min-w-[40px] max-w-[60px]",
        className,
      )}
    >
      <UserInformation
        open={open}
        handleOpen={handleOpen}
        layoutDone={layoutDone}
      />

      <NavigationMenu open={open} layoutDone={layoutDone} />
    </motion.nav>
  );
}

function UserInformation({
  open,
  handleOpen,
  layoutDone,
}: {
  open: boolean;
  handleOpen: (value: boolean) => void;
  layoutDone: boolean;
}) {
  const user = useUserStore((s) => s.user);

  return (
    <>
      <div
        className={cn(
          "flex flex-col gap-4 items-center justify-center py-8",
          open ? "px-8" : "px-1",
        )}
      >
        <motion.img
          layout
          src={user?.avatar}
          alt={user?.name ?? "User avatar"}
          className={cn(
            "aspect-square rounded-full ring-white",
            open ? "w-16 " : "w-8",
            open ? "ring-4" : "ring-2",
          )}
        />
        <div
          className={cn(
            "flex gap-2 items-center justify-center rounded-2xl px-2 py-1",
            open ? "flex-row" : "flex-col",
          )}
        >
          <motion.div
            layout="position"
            className={cn(
              "text-base font-bold",
              open ? "space-x-1" : "space-x-0",
            )}
          >
            {open &&
              user?.name.split(" ").map((w, i) => {
                return (
                  <span>
                    <motion.p
                      layoutId={`name-character-${i}`}
                      className="inline"
                    >
                      {w[0]}
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: open && layoutDone ? 1 : 0 }}
                      className="inline"
                    >
                      {w.slice(1)}
                    </motion.p>
                  </span>
                );
              })}

            {!open &&
              user?.name.split(" ").map((w, i) => {
                return (
                  <motion.p layoutId={`name-character-${i}`} className="inline">
                    {w[0]}
                  </motion.p>
                );
              })}
          </motion.div>
          <motion.button
            layout="position"
            onClick={() => handleOpen(!open)}
            className="w-6 h-6 hover:ring-1 rounded-full hover-bg-white"
          >
            <motion.div
              layout
              animate={{
                rotate: open ? 0 : -90,
              }}
            >
              <FontAwesomeIcon icon={faAngleDown} className="text-base" />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </>
  );
}

function NavigationMenu({
  open,
  layoutDone,
}: {
  open: boolean;
  layoutDone: boolean;
}) {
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
              <motion.div layout="position" className="w-7 text-lg">
                <FontAwesomeIcon icon={i.icon} />
              </motion.div>
              {open && layoutDone && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-bold"
                >
                  {i.label}
                </motion.p>
              )}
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
