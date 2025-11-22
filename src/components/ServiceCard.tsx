'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import * as Icons from 'lucide-react'
import { cardVariants } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  title: string
  icon: string
  gradient: string
  onClick: () => void
}

export default function ServiceCard({ title, icon, gradient, onClick }: ServiceCardProps) {
  const IconComponent = (Icons as any)[icon] as LucideIcon

  return (
    <motion.button
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-2xl p-8 text-white",
        "bg-gradient-to-br shadow-xl",
        "transform transition-all duration-300",
        "focus:outline-none focus:ring-4 focus:ring-white/50",
        "group cursor-pointer",
        gradient
      )}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
        {IconComponent && (
          <IconComponent className="w-16 h-16 drop-shadow-lg" strokeWidth={1.5} />
        )}
        <h3 className="text-2xl font-bold text-center font-display">
          {title}
        </h3>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-tr-full" />
    </motion.button>
  )
}
