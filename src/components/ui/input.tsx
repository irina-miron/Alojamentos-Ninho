import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-green3 bg-almostwhite px-3 py-2 text-base ring-offset-almostwhite file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-green1 placeholder:text-green2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green1 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
