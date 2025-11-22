'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import Modal from './Modal'
import { galleryItems } from '@/lib/data'
import { fadeIn } from '@/lib/animations'

interface ModalGalleryProps {
  isOpen: boolean
  onClose: () => void
}

export default function ModalGallery({ isOpen, onClose }: ModalGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous')
  const [lightboxImage, setLightboxImage] = useState<number | null>(null)

  const categories = ['Tous', 'Musical', 'Théâtre', 'Audiovisuel', 'Arts Plastiques']

  const filteredItems = selectedCategory === 'Tous'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory)

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Galerie" maxWidth="2xl">
        <div className="p-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer"
                onClick={() => setLightboxImage(item.id)}
              >
                {/* Placeholder Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold text-center px-4">
                    {item.title}
                  </span>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100">
                  <h3 className="text-white font-bold text-lg mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="text-white/90 text-sm mb-1">{item.category}</p>
                  {item.date && (
                    <p className="text-white/75 text-xs">{item.date}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Aucune image dans cette catégorie
            </div>
          )}

          {/* Info Note */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note :</strong> Les images affichées sont des exemples. Pour voir nos réalisations complètes,
              visitez notre page Facebook ou contactez-nous pour recevoir notre dossier de présentation.
            </p>
          </div>
        </div>
      </Modal>

      {/* Lightbox */}
      {lightboxImage !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            aria-label="Fermer"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="max-w-4xl w-full">
            {galleryItems.find(item => item.id === lightboxImage) && (
              <div className="bg-white rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                  <span className="text-white text-2xl font-semibold">
                    {galleryItems.find(item => item.id === lightboxImage)?.title}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {galleryItems.find(item => item.id === lightboxImage)?.title}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {galleryItems.find(item => item.id === lightboxImage)?.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{galleryItems.find(item => item.id === lightboxImage)?.category}</span>
                    <span>{galleryItems.find(item => item.id === lightboxImage)?.date}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
