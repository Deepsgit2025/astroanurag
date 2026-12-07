import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { siteContent } from '../data/content'
import RouteTransition from '../components/common/RouteTransition'
import { Compass, Home as HomeIcon } from 'lucide-react'

export default function NotFound() {
  const { lang, t } = useLanguage()
  const { notFound } = siteContent

  return (
    <RouteTransition>
      <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 py-20 text-center">
        <div className="max-w-md mx-auto card-clean p-8 sm:p-12">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center text-primary mb-6">
            <Compass className="w-8 h-8" />
          </div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">404 Error</div>
          <h1 className="font-serif text-3xl font-bold text-ink mb-3">
            {t(notFound.heading)}
          </h1>
          <p className="text-sm text-muted mb-8 leading-relaxed">
            {t(notFound.message)}
          </p>
          <Link
            to="/"
            className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider"
          >
            <HomeIcon className="w-4 h-4" />
            {t(notFound.btnHome)}
          </Link>
        </div>
      </div>
    </RouteTransition>
  )
}
