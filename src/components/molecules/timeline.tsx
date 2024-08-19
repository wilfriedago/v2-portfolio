"use client"

import { motion } from "framer-motion"
import { useState } from "react"

import { cx } from "@/utils/cx"

type TimelineProps = React.HTMLAttributes<HTMLDivElement> & {
  start: number
  end: number
}

export const Timeline = ({ start, end, className, ...props }: Readonly<TimelineProps>) => {
  const years = Array.from({ length: end - start + 1 }, (_, i) => 2024 - i)

  const [selected, setSelected] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
  }

  const calculateScale = (index: number) => {
    if (hoveredIndex === null) return 0.4
    return Math.max(1 - Math.abs(index - hoveredIndex) * 0.2, 0.4)
  }

  return (
    <div className={cx("flex h-[500px] w-full items-center justify-center", className)} {...props}>
      <div className="flex flex-col">
        {years.map((year, index) => {
          const isSelectedIndex = selected === index

          return (
            <button
              key={year}
              type="button"
              className="relative inline-flex items-end justify-center py-1"
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              onClick={() => setSelected(index)}
              onTouchStart={() => handleMouseEnter(index)}
              onTouchEnd={handleMouseLeave}>
              <motion.div
                initial={{ scale: 0.4 }}
                animate={{ scale: calculateScale(index) }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`h-1 w-10 rounded-[4px] ${isSelectedIndex ? "text-yellow-600" : "text-orange-600 dark:text-orange-400"}`}
              />
              {hoveredIndex === index ? (
                <motion.span
                  initial={{ opacity: 0, filter: `blur(4px)`, scale: 0.4 }}
                  animate={{ opacity: 1, filter: `blur(0px)`, scale: 1 }}
                  transition={{ duration: 0.15, delay: 0.1 }}
                  className={`absolute -top-0.5 left-12 text-[11px] ${isSelectedIndex ? "text-yellow-600" : "text-orange-600 dark:text-orange-400"}`}>
                  {year}
                </motion.span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
