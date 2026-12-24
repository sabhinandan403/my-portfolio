/* From neu (MIT License) - https://neu.beyondtheinnovation.com */
import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { capFaceClasses, capLiftSmClasses } from "@/components/ui/neu/knob"

/* Travel is width - 2 * padding - thumb: 56-6-22=28. LOCAL: default size
   only, and children render inside the thumb for the sun/moon icon. */
function Switch({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "neu-groove peer group/switch relative inline-flex h-7 w-14 shrink-0 cursor-pointer items-center p-[3px] after:absolute after:-inset-x-3 after:-inset-y-2 [transition:background-color_400ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:[transition:none] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-accent [--switch-travel:calc(28px*var(--neu-dir))]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          capFaceClasses,
          capLiftSmClasses,
          "pointer-events-none flex size-5.5 translate-x-0 items-center justify-center [transition:translate_400ms_cubic-bezier(0.23,1,0.32,1)] data-[state=checked]:translate-x-(--switch-travel) motion-reduce:[transition:none]"
        )}
      >
        {children}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
