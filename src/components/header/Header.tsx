import { cn } from "../../lib/utils";
import { Notifications } from "./subcomponents/Notifications";
import { StatusBar } from "./subcomponents/StatusBar";

type HeaderProps = { className?: string };

export const Header = ({ className }: HeaderProps) => {
  return (
    <div
      className={cn(
        "w-full h-[var(--header-height)] flex items-center justify-end gap-12 px-20",
        className,
      )}
    >
      <StatusBar />

      <Notifications />
    </div>
  );
};
