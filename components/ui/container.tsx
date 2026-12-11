import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = ComponentProps<"div"> & { padded?: boolean };

export function Container({ className, padded = true, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full min-w-0 max-w-7xl", padded && "px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
