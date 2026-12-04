import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={twMerge("rounded-lg border bg-card text-card-foreground shadow-sm", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={twMerge("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={className} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={twMerge("p-6 pt-0", className)} {...props} />;
}
