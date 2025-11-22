import { LucideIcon } from 'lucide-react'

export interface Service {
  id: number
  title: string
  price: string
  duration: string
  description: string
  icon: string
  color: 'blue' | 'purple' | 'green' | 'orange'
  features: string[]
  detailedDescription?: string
  targetAudience?: string
}

export interface Zone {
  name: string
  priority: 1 | 2 | 3
  status: 'active' | 'planned' | 'future'
  coordinates?: { x: number; y: number }
}

export interface Testimonial {
  id: number
  school: string
  text: string
  author: string
  role: string
  year: number
  rating?: number
}

export interface GalleryItem {
  id: number
  title: string
  category: 'Musical' | 'Théâtre' | 'Audiovisuel' | 'Arts Plastiques'
  imageUrl: string
  description?: string
  date?: string
}

export interface ContactFormData {
  establishmentName: string
  contactName: string
  email: string
  phone: string
  serviceInterested: string
  message: string
}

export interface ModalCardData {
  id: string
  title: string
  icon: string
  color: string
  gradient: string
}

export type ModalType = 'services' | 'gallery' | 'zone' | 'testimonials' | 'contact' | 'about' | null
