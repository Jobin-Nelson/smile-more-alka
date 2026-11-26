import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type ButtonProps = {
  variant?: Variant;
} & ComponentProps<"button">;

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        "transition-all duration-200 rounded-lg px-3 py-2 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-medium text-sm",
        getVariant(variant),
        className,
      )}
      {...props}
    >
      {props.children}
    </button>
  );
}

function getVariant(variant: Variant) {
  switch (variant) {
    case "primary":
      return "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40";
    case "secondary":
      return "bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-600";
    case "ghost":
      return "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50";
    case "outline":
      return "border-2 border-zinc-600 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800/50 hover:text-white";
    default:
      throw new Error(`Invalid variant: ${variant satisfies never}`);
  }
}
