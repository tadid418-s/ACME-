'use client';

import * as React from "react"
import { cn } from "@/lib/utils"

interface MenuToggleIconProps extends React.SVGAttributes<SVGSVGElement> {
  open?: boolean
  duration?: number
}

export function MenuToggleIcon({ open = false, duration = 300, className, ...props }: MenuToggleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("transition-transform", className)}
      style={{
        transitionDuration: `${duration}ms`,
        transform: open ? "rotate(90deg)" : "rotate(0deg)",
      }}
      {...props}
    >
      {open ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </>
      )}
    </svg>
  )
}
