'use client'

import { Heart, Target, Users, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import Modal from './Modal'
import { aboutContent } from '@/lib/data'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface ModalAboutProps {
  isOpen: boolean
  onClose: () => void
}

export default function ModalAbout({ isOpen, onClose }: ModalAboutProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="À Propos" maxWidth="2xl">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="p-6 space-y-8"
      >
        {/* Mission */}
        <motion.div variants={fadeInUp}>
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mr-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Notre Mission</h3>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {aboutContent.mission}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeInUp}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {aboutContent.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 text-center"
              >
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-700 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div variants={fadeInUp}>
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Nos Valeurs</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aboutContent.values.map((value, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-xl p-5 hover:border-purple-200 transition-colors duration-300"
              >
                <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                  <Sparkles className="w-5 h-5 text-purple-500 mr-2" />
                  {value.title}
                </h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div variants={fadeInUp}>
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mr-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Notre Équipe</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutContent.team.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-sm text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div variants={fadeInUp}>
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-3">Travaillons ensemble !</h3>
            <p className="text-lg mb-6">
              Ensemble, donnons à vos élèves les outils pour s'exprimer et créer
            </p>
            <button
              onClick={onClose}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Découvrir nos services
            </button>
          </div>
        </motion.div>
      </motion.div>
    </Modal>
  )
}
