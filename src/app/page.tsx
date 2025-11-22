'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ModalServices from '@/components/Modal/ModalServices'
import ModalGallery from '@/components/Modal/ModalGallery'
import ModalContact from '@/components/Modal/ModalContact'
import ModalTestimonials from '@/components/Modal/ModalTestimonials'
import ModalZone from '@/components/Modal/ModalZone'
import ModalAbout from '@/components/Modal/ModalAbout'
import { useModal } from '@/hooks/useModal'
import { ModalType } from '@/types'

export default function Home() {
  const { activeModal, openModal, closeModal, isOpen } = useModal()
  const [preSelectedService, setPreSelectedService] = useState<string | undefined>()

  const handleOpenContact = (service?: string) => {
    setPreSelectedService(service)
    openModal('contact')
  }

  const handleOpenModal = (modal: ModalType) => {
    setPreSelectedService(undefined)
    openModal(modal)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero onOpenModal={handleOpenModal} />

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Modals */}
      <ModalServices
        isOpen={isOpen('services')}
        onClose={closeModal}
        onOpenContact={handleOpenContact}
      />

      <ModalGallery
        isOpen={isOpen('gallery')}
        onClose={closeModal}
      />

      <ModalContact
        isOpen={isOpen('contact')}
        onClose={closeModal}
        preSelectedService={preSelectedService}
      />

      <ModalTestimonials
        isOpen={isOpen('testimonials')}
        onClose={closeModal}
      />

      <ModalZone
        isOpen={isOpen('zone')}
        onClose={closeModal}
      />

      <ModalAbout
        isOpen={isOpen('about')}
        onClose={closeModal}
      />
    </main>
  )
}
