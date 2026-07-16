'use client'

import { AnimatePresence, motion } from 'motion/react'

import { useState } from 'react'

import { BellIcon, CrossIcon, HeartIcon, PlusIcon, StarIcon } from '../atoms/icons'

const menuItems = [
  { id: 'heart', icon: HeartIcon, color: 'text-red-500' },
  { id: 'star', icon: StarIcon, color: 'text-yellow-500' },
  { id: 'bell', icon: BellIcon, color: 'text-blue-500' }
]

export function AnimatedMenuWidget() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleItemClick = () => {
    setIsOpen(false)
  }

  return (
    <div className="fixed right-8 bottom-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-4 flex flex-col items-center space-y-4">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                className={`flex size-12 items-center justify-center rounded-full bg-gray-800 ${item.color} shadow-lg transition-colors hover:bg-gray-700`}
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
      <motion.button onClick={toggleMenu} animate={{ rotate: isOpen ? 45 : 0 }} className="flex size-16 items-center justify-center rounded-full bg-gray-800 text-white shadow-lg transition-colors hover:bg-gray-700">
        {isOpen ? <CrossIcon /> : <PlusIcon />}
      </motion.button>
    </div>
  )
}
