import React from 'react'
import { MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function FloatingWhatsApp() {
  const { lang } = useLanguage()

  const message = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अनुराग जी, मैं परामर्श के संबंध में जानकारी प्राप्त करना चाहता/चाहती हूँ।'
      : 'Namaste Anurag ji, I would like to inquire about a consultation with you.'
  )
  const url = `https://wa.me/919243419282?text=${message}`

  return (
    <aside
      aria-label="Direct WhatsApp contact"
      className="fixed bottom-6 right-4 sm:right-6 z-40 safe-bottom no-print"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat directly on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </aside>
  )
}

