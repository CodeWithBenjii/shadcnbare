"use client"

import * as React from "react"
import { Check, ChevronRight, Copy, Terminal, CircleHelp, type LucideIcon } from "lucide-react"

const icons:Record<string,LucideIcon>={
  CheckIcon:Check,
  ChevronRightIcon:ChevronRight,
  CopyIcon:Copy,
  TerminalIcon:Terminal,
}

// Compatibility adapter for registry components copied from the upstream
// multi-icon showcase. Pico selects the Lucide icon family for its docs.
export function IconPlaceholder({
  lucide,
  tabler: _tabler,
  hugeicons: _hugeicons,
  phosphor: _phosphor,
  remixicon: _remixicon,
  ...props
}:React.SVGProps<SVGSVGElement>&{
  lucide:string;tabler?:string;hugeicons?:string;phosphor?:string;remixicon?:string
}) {
  const Component=icons[lucide]??CircleHelp
  return <Component {...props} />
}
