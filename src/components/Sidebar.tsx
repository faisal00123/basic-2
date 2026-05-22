import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  position?: 'left' | 'right'
  width?: string
}

const sidebarVariants = {
  open: { x: 0 },
  closed: (position: string) => ({
    x: position === 'left' ? '-100%' : '100%'
  })
}

export function Sidebar({ 
  isOpen, 
  onClose, 
  children, 
  position = 'left', 
  width = '280px' 
}: SidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/30"
            onClick={onClose}
          />
          <motion.div
            custom={position}
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 z-50 h-full bg-white shadow-xl"
            style={{ 
              [position]: 0, 
              width 
            }}
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold">Menu</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-4 overflow-y-auto h-full">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}