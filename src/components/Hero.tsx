'use client'

import { motion } from 'framer-motion'
import ServiceCard from './ServiceCard'
import { modalCards } from '@/lib/data'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { ModalType } from '@/types'

interface HeroProps {
  onOpenModal: (modal: ModalType) => void
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      </div>

      {/* Floating shapes animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          {/* Logo placeholder */}
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-white text-4xl font-bold">ABW</span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 font-display"
          >
            Arts Black <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">&</span> White
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-4"
          >
            Éducation artistique pour les écoles de Mayotte
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Musique • Théâtre • Audiovisuel • Arts Plastiques
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {modalCards.map((card) => (
            <motion.div key={card.id} variants={fadeInUp}>
              <ServiceCard
                title={card.title}
                icon={card.icon}
                gradient={card.gradient}
                onClick={() => onOpenModal(card.id as ModalType)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Cliquez sur une carte pour découvrir nos services
          </p>
          <motion.button
            onClick={() => onOpenModal('contact')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Demander un devis gratuit
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
