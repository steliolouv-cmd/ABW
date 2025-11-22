'use client'

import { MapPin, CheckCircle, Clock, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'
import Modal from './Modal'
import { zones } from '@/lib/data'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface ModalZoneProps {
  isOpen: boolean
  onClose: () => void
}

export default function ModalZone({ isOpen, onClose }: ModalZoneProps) {
  const activeZones = zones.filter(z => z.status === 'active')
  const plannedZones = zones.filter(z => z.status === 'planned')
  const futureZones = zones.filter(z => z.status === 'future')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700'
      case 'planned':
        return 'bg-yellow-100 text-yellow-700'
      case 'future':
        return 'bg-gray-100 text-gray-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5" />
      case 'planned':
        return <Clock className="w-5 h-5" />
      case 'future':
        return <Calendar className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif'
      case 'planned':
        return 'Planifié'
      case 'future':
        return 'Futur'
      default:
        return status
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Zones d'Intervention" maxWidth="2xl">
      <div className="p-6">
        {/* Map SVG Placeholder */}
        <div className="mb-8 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl p-8 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
              Mayotte
            </h3>
            <p className="text-gray-700 text-center mb-4">
              Nous intervenons principalement sur la zone de Mamoudzou et ses environs
            </p>

            {/* Simple map representation */}
            <div className="relative w-full max-w-md mx-auto h-64 bg-white/50 rounded-lg backdrop-blur-sm">
              {zones.filter(z => z.coordinates).map((zone) => (
                <div
                  key={zone.name}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${zone.coordinates!.x}%`,
                    top: `${zone.coordinates!.y}%`
                  }}
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      zone.status === 'active' ? 'bg-green-500' :
                      zone.status === 'planned' ? 'bg-yellow-500' :
                      'bg-gray-400'
                    } shadow-lg`}
                  />
                  <span className="absolute top-4 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap bg-white/80 px-2 py-1 rounded">
                    {zone.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-200/30 rounded-full blur-2xl" />
        </div>

        {/* Zones List */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Active Zones */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
              Zones Actives ({activeZones.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {activeZones.map((zone) => (
                <div
                  key={zone.name}
                  className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg"
                >
                  {getStatusIcon(zone.status)}
                  <span className="font-medium text-gray-900">{zone.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Planned Zones */}
          {plannedZones.length > 0 && (
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <Clock className="w-6 h-6 text-yellow-500 mr-2" />
                Zones Planifiées ({plannedZones.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {plannedZones.map((zone) => (
                  <div
                    key={zone.name}
                    className="flex items-center space-x-2 p-3 bg-yellow-50 rounded-lg"
                  >
                    {getStatusIcon(zone.status)}
                    <span className="font-medium text-gray-900">{zone.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Future Zones */}
          {futureZones.length > 0 && (
            <motion.div variants={fadeInUp}>
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                <Calendar className="w-6 h-6 text-gray-500 mr-2" />
                Expansion Future ({futureZones.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {futureZones.map((zone) => (
                  <div
                    key={zone.name}
                    className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg"
                  >
                    {getStatusIcon(zone.status)}
                    <span className="font-medium text-gray-900">{zone.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h4 className="font-bold text-blue-900 mb-2">💡 Votre commune n'est pas listée ?</h4>
          <p className="text-blue-800">
            Nous sommes en constante expansion ! Contactez-nous pour discuter de la possibilité
            d'intervenir dans votre établissement, où qu'il soit situé à Mayotte.
          </p>
        </div>
      </div>
    </Modal>
  )
}
