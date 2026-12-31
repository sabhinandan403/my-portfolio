/* From neu (MIT License) - https://neu.beyondtheinnovation.com
   LOCAL: horizontal carved tray only; it wraps to a full-width column on phones. */
import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { keyRadiusClasses, SlidingKey, useSlidingKey } from "@/components/ui/neu/sliding-key"

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("group/tabs", className)} {...props} />
}

/* The same carved tray and sliding cap as ToggleGroup. */
function TabsList({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  const { ref: listRef, rect } = useSlidingKey<HTMLDivElement>(
    "[data-slot=tabs-trigger][data-state=active]",
    true,
    ref
  )

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-key={rect ? "sliding" : "item"}
      ref={listRef}
      className={cn(
        "neu-pressed neu-concave group/tabs-list relative flex w-full flex-col gap-0.5 p-1.5 [--neu-depth:0.6] md:w-fit md:max-w-full md:flex-row md:flex-wrap",
        className
      )}
      {...props}
    >
      <SlidingKey rect={rect} />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        keyRadiusClasses,
        "neu-state-cap relative inline-flex h-9 items-center justify-start gap-2 border border-transparent px-3.5 text-sm font-medium whitespace-nowrap select-none text-(--neu-text-muted) [transition:color_var(--neu-ease-release)] outline-none hover:text-(--neu-text) focus-visible:z-10 focus-visible:outline-solid focus-visible:outline-(length:--neu-ring-width) focus-visible:outline-offset-(--neu-ring-offset) focus-visible:outline-(--neu-ring) data-[state=active]:text-(--neu-knob-ink) motion-reduce:[transition:none] md:justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[key=sliding]/tabs-list:[background:none] group-data-[key=sliding]/tabs-list:[box-shadow:none]",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "rounded-xl outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
