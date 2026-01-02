import React from "react"
import { cn } from "@/lib/utils"

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 10,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  ...props
}) {
  const calculatedDuration = duration / speed
  const iconColor = "#23CEFA"

  return (
    <>
      {/* Orbit Path */}
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <circle
            className="stroke-[#23CEFA] stroke-1"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}

      {/* Orbiting Icons */}
      {React.Children.map(children, (child, index) => {
        const angle = (360 / React.Children.count(children)) * index

        return (
          <div
            style={{
              "--duration": `${calculatedDuration}s`,
              "--radius": `${radius}px`,
              "--angle": `${angle}deg`,
              "--icon-size": `${iconSize}px`,
              color: iconColor,
              animationDirection: reverse ? "reverse" : "normal", // ✅ this line fixes reverse
            }}
            className={cn(
              "animate-orbit absolute flex w-(--icon-size) h-(--icon-size)transform-gpu items-center justify-center rounded-full",
              className
            )}
            {...props}
          >
            {child}
          </div>
        )
      })}
    </>
  )
}
