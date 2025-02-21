'use client'

import { useState } from 'react'

import { AnimatePresence, motion } from 'motion/react'

import { BellIcon, CrossIcon, HeartIcon, PlusIcon, StarIcon } from '../atoms/icons'

const menuItems = [
  { icon: HeartIcon, color: 'text-red-500' },
  { icon: StarIcon, color: 'text-yellow-500' },
  { icon: BellIcon, color: 'text-blue-500' }
]

export const AnimatedMenuWidget = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleItemClick = () => {
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-8 right-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 flex flex-col items-center space-y-4"
          >
            {menuItems.map((item, index) => (
              <motion.button
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                className={`flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 ${item.color} shadow-lg transition-colors hover:bg-gray-700`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={handleItemClick}
              >
                <item.icon />
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={toggleMenu}
        animate={{ rotate: isOpen ? 45 : 0 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-800 text-white shadow-lg transition-colors hover:bg-gray-700"
      >
        {isOpen ? <CrossIcon /> : <PlusIcon />}
      </motion.button>
    </div>
  )
}
