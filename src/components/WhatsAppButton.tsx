'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton({ message }: { message?: string } = {}) {
  const text = message
    ? encodeURIComponent(message)
    : 'Buongiorno%2C%20vorrei%20informazioni%20sui%20vostri%20progetti%20immobiliari.'
  return (
    <motion.a
      href={`https://wa.me/393454636063?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300"
      aria-label="Contattaci su WhatsApp"
    >
      <MessageCircle size={26} />
    </motion.a>
  )
}
