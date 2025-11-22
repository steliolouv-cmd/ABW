'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import Modal from './Modal'
import { testimonials } from '@/lib/data'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface ModalTestimonialsProps {
  isOpen: boolean
  onClose: () => void
}

export default function ModalTestimonials({ isOpen, onClose }: ModalTestimonialsProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Témoignages" maxWidth="2xl">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="p-6 space-y-6"
      >
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.id}
            variants={fadeInUp}
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            {/* Quote Icon */}
            <div className="flex items-start mb-4">
              <Quote className="w-10 h-10 text-blue-400 flex-shrink-0 mr-3" />
              <div className="flex-1">
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  "{testimonial.text}"
                </p>
              </div>
            </div>

            {/* Rating */}
            {testimonial.rating && (
              <div className="flex items-center mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            )}

            {/* Author Info */}
            <div className="border-t border-gray-200 pt-4 mt-4">
              <p className="font-bold text-gray-900">{testimonial.author}</p>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
              <p className="text-sm font-semibold text-blue-600 mt-1">{testimonial.school}</p>
              <p className="text-xs text-gray-500 mt-1">Année {testimonial.year}</p>
            </div>
          </motion.div>
        ))}

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Rejoignez nos partenaires !</h3>
          <p className="mb-4">
            Plus de 15 établissements nous font déjà confiance
          </p>
          <div className="flex items-center justify-center space-x-2">
            <Star className="w-6 h-6 fill-current" />
            <span className="text-2xl font-bold">98%</span>
            <span>de satisfaction</span>
          </div>
        </div>
      </motion.div>
    </Modal>
  )
}
