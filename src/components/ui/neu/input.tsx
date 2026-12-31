/* From neu (MIT License) - https://neu.beyondtheinnovation.com */
import * as React from "react"

import { cn } from "@/lib/utils"

/* A field is a well carved into the surface, so the inset pair is always on. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "neu-key neu-pressed neu-field neu-concave h-10 w-full min-w-0 px-3.5 py-1 text-base [--neu-depth:0.6] selection:bg-(--neu-ring) selection:text-(--neu-surface) placeholder:text-(--neu-text-muted) disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
