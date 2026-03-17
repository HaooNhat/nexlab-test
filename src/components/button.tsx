import { cn } from "../lib/utils";

interface ButtonProps extends React.ComponentProps<"button"> {
  className?: string;
}

export default function Button({ className, ...props }: ButtonProps) {
  return (
    <>
      <button
        {...props}
        className={cn(
          "w-9 h-9 p-2 hover:bg-gray-100 rounded-full transition-colors",
          className,
        )}
      ></button>
    </>
  );
}
