/* From neu (MIT License) - https://neu.beyondtheinnovation.com */
import * as React from "react"

import { cn } from "@/lib/utils"

/* Same carved well as the input. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "neu-key neu-pressed neu-field neu-concave field-sizing-content flex min-h-28 w-full px-3.5 py-2.5 text-base [--neu-depth:0.6] selection:bg-(--neu-ring) selection:text-(--neu-surface) placeholder:text-(--neu-text-muted) disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
