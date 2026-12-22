import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Darker chrome for use on the dark (bg-primary) sections. */
  dark?: boolean;
};

/** A minimal browser window around a platform screenshot or demo video. */
export const BrowserFrame = ({ children, className, dark }: Props) => (
  <div
    className={cn(
      "overflow-hidden rounded-xl border shadow-lg",
      dark ? "border-white/10 bg-white/5" : "border-border/10 bg-white",
      className,
    )}
  >
    <div
      aria-hidden="true"
      className={cn(
        "flex h-8 items-center gap-1.5 border-b px-3",
        dark ? "border-white/10" : "border-border/10 bg-neutral-50",
      )}
    >
      <span className="size-2.5 rounded-full bg-rose-300" />
      <span className="size-2.5 rounded-full bg-amber-300" />
      <span className="size-2.5 rounded-full bg-emerald-300" />
      <span
        className={cn(
          "ml-3 h-4 w-40 max-w-[50%] rounded-full",
          dark ? "bg-white/10" : "bg-neutral-200/70",
        )}
      />
    </div>
    <div className="relative">{children}</div>
  </div>
);
