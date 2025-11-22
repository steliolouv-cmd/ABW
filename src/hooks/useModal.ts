'use client'

import { useState, useCallback, useEffect } from 'react'
import { ModalType } from '@/types'

interface UseModalReturn {
  activeModal: ModalType
  openModal: (modal: ModalType) => void
  closeModal: () => void
  isOpen: (modal: ModalType) => boolean
}

export function useModal(): UseModalReturn {
  const [activeModal, setActiveModal] = useState<ModalType>(null)

  const openModal = useCallback((modal: ModalType) => {
    setActiveModal(modal)
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setActiveModal(null)
    // Restore body scroll
    document.body.style.overflow = 'unset'
  }, [])

  const isOpen = useCallback((modal: ModalType) => {
    return activeModal === modal
  }, [activeModal])

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [activeModal, closeModal])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return {
    activeModal,
    openModal,
    closeModal,
    isOpen
  }
}
