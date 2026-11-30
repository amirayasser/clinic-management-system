import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
        secondary:
          "border-primary/10 bg-secondary text-secondary-foreground hover:bg-secondary/70",
        outline: "border-border bg-card text-muted-foreground",
        success:
          "border-emerald-200/70 bg-emerald-50 text-emerald-700",
        warning:
          "border-amber-200/70 bg-amber-50 text-amber-700",
        danger:
          "border-rose-200/70 bg-rose-50 text-rose-700",
        info:
          "border-sky-200/70 bg-sky-50 text-sky-700",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge, badgeVariants }
