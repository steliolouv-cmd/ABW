'use client'

import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { getWhatsAppLink } from '@/lib/utils'
import { contactInfo } from '@/lib/data'

export default function WhatsAppButton() {
  const defaultMessage = "Bonjour, je souhaite obtenir des informations sur vos ateliers artistiques pour notre établissement."

  return (
    <motion.a
      href={getWhatsAppLink(contactInfo.whatsapp, defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-colors duration-300 group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />

      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />

      {/* Tooltip */}
      <span className="absolute right-20 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Contactez-nous sur WhatsApp
      </span>
    </motion.a>
  )
}
