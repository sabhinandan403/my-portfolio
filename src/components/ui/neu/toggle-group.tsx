/* From neu (MIT License) - https://neu.beyondtheinnovation.com
   LOCAL: single-select only, one size. */
import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { keyRadiusClasses, SlidingKey, useSlidingKey } from "@/components/ui/neu/sliding-key"

/* A carved well; the pressed item is the knob raised out of it, and slides to
   the pressed item. Until it is measured, the pressed item paints its own
   knob (data-key=item), so no render shows an empty well. */
function ToggleGroup({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  const { ref: groupRef, rect: key } = useSlidingKey<HTMLDivElement>(
    "[data-slot=toggle-group-item][data-state=on]",
    props.type === "single",
    ref
  )

  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-key={key ? "sliding" : "item"}
      ref={groupRef}
      className={cn(
        "neu-pressed neu-concave group/toggle-group relative flex w-fit items-center gap-0.5 p-1 [--neu-depth:0.25]",
        className
      )}
      {...props}
    >
      <SlidingKey rect={key} />
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "neu-state-cap relative inline-flex h-8 shrink-0 items-center justify-center gap-2 border border-transparent px-3 text-sm font-medium whitespace-nowrap select-none text-(--neu-text-muted) outline-none [transition:color_var(--neu-ease-release)] hover:not-data-[state=on]:bg-[color-mix(in_oklab,var(--neu-text)_6%,transparent)] hover:not-data-[state=on]:text-(--neu-text) focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-(length:--neu-ring-width) focus-visible:outline-offset-(--neu-ring-offset) focus-visible:outline-(--neu-ring) data-[state=on]:text-(--neu-knob-ink) disabled:pointer-events-none disabled:opacity-50 group-data-[key=sliding]/toggle-group:data-[state=on]:[background:none] group-data-[key=sliding]/toggle-group:data-[state=on]:[box-shadow:none]",
        keyRadiusClasses,
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
