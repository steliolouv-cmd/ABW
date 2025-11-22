'use client'

import { MessageCircle, Mail, Facebook } from 'lucide-react'
import Modal from './Modal'
import ContactForm from '../ContactForm'
import { contactInfo } from '@/lib/data'
import { getWhatsAppLink, getEmailLink } from '@/lib/utils'

interface ModalContactProps {
  isOpen: boolean
  onClose: () => void
  preSelectedService?: string
}

export default function ModalContact({ isOpen, onClose, preSelectedService }: ModalContactProps) {
  const defaultWhatsAppMessage = "Bonjour, je souhaite obtenir des informations sur vos ateliers artistiques pour notre établissement."

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Contactez-nous" maxWidth="xl">
      <div className="p-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <a
            href={getWhatsAppLink(contactInfo.whatsapp, defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 group"
          >
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
            <p className="text-sm text-gray-600 text-center">Réponse rapide</p>
          </a>

          <a
            href={getEmailLink(contactInfo.email, 'Demande d\'information')}
            className="flex flex-col items-center p-6 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200 group"
          >
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
            <p className="text-sm text-gray-600 text-center">contact@artsblackwhite.yt</p>
          </a>

          <a
            href={contactInfo.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200 group"
          >
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Facebook className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Facebook</h3>
            <p className="text-sm text-gray-600 text-center">Suivez-nous</p>
          </a>
        </div>

        {/* Divider */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-sm text-gray-500">Ou remplissez le formulaire</span>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm preSelectedService={preSelectedService} />
      </div>
    </Modal>
  )
}
