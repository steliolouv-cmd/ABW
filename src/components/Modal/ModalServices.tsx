'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { LucideIcon } from 'lucide-react'
import Modal from './Modal'
import { services } from '@/lib/data'
import { fadeIn } from '@/lib/animations'

interface ModalServicesProps {
  isOpen: boolean
  onClose: () => void
  onOpenContact: (preSelectedService?: string) => void
}

export default function ModalServices({ isOpen, onClose, onOpenContact }: ModalServicesProps) {
  const [activeTab, setActiveTab] = useState(0)
  const activeService = services[activeTab]

  const IconComponent = (Icons as any)[activeService.icon] as LucideIcon

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nos Services" maxWidth="2xl">
      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 px-6">
        {services.map((service, index) => (
          <button
            key={service.id}
            onClick={() => setActiveTab(index)}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors duration-200 border-b-2 ${
              activeTab === index
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {service.title}
          </button>
        ))}
      </div>

      {/* Service Content */}
      <motion.div
        key={activeTab}
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="p-6"
      >
        {/* Header */}
        <div className="flex items-start space-x-4 mb-6">
          <div className={`p-4 rounded-xl bg-gradient-to-br ${
            activeService.color === 'blue' ? 'from-blue-500 to-cyan-500' :
            activeService.color === 'purple' ? 'from-purple-500 to-pink-500' :
            activeService.color === 'green' ? 'from-green-500 to-emerald-500' :
            'from-orange-500 to-red-500'
          }`}>
            {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{activeService.title}</h3>
            <p className="text-gray-600">{activeService.description}</p>
          </div>
        </div>

        {/* Price & Duration */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Tarif</p>
            <p className="text-2xl font-bold text-blue-600">{activeService.price}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Durée</p>
            <p className="text-2xl font-bold text-purple-600">{activeService.duration}</p>
          </div>
        </div>

        {/* Detailed Description */}
        {activeService.detailedDescription && (
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Description détaillée</h4>
            <p className="text-gray-700 leading-relaxed">{activeService.detailedDescription}</p>
          </div>
        )}

        {/* Features */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">Ce qui est inclus</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeService.features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Icons.Check className="w-3 h-3 text-green-600" />
                </div>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Target Audience */}
        {activeService.targetAudience && (
          <div className="mb-6 bg-gray-50 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Public ciblé</h4>
            <p className="text-gray-700">{activeService.targetAudience}</p>
          </div>
        )}

        {/* CTA Button */}
        <button
          onClick={() => {
            onClose()
            onOpenContact(activeService.title)
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Demander un devis pour {activeService.title}
        </button>
      </motion.div>
    </Modal>
  )
}
