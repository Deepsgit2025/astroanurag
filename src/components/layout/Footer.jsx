import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { siteContent } from '../../data/content'
import Logo from '../common/Logo'
import { Phone, MapPin, ArrowUp, ExternalLink, MessageCircle } from 'lucide-react'

export default function Footer() {
  const { lang, t } = useLanguage()
  const { footer, brand, nav, experience } = siteContent

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const footerLinks = [
    { label: t(nav.home), path: '/' },
    { label: t(nav.about), path: '/about' },
    { label: t(nav.services), path: '/services' },
    { label: t(nav.kundli), path: '/kundli' },
    { label: t(nav.numerology), path: '/numerology' },
    { label: t(nav.contact), path: '/contact' },
  ]

  const whatsappUrl = `${brand.whatsappBaseUrl}?text=${encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अनुराग जी, मैं परामर्श के लिए संपर्क करना चाहता/चाहती हूँ।'
      : 'Namaste Anurag ji, I would like to book a consultation.'
  )}`

  return (
    <footer className="border-t border-border bg-white/70 backdrop-blur-sm py-14 text-muted text-xs">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border/80">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="Anurag Tiwari Home">
              <Logo size="default" />
            </Link>
            <p className="text-sm text-ink/80 font-normal max-w-sm leading-relaxed pt-2">
              {t(footer.tagline)}
            </p>
            <div className="flex flex-col gap-2.5 pt-2 text-ink text-xs font-medium">
              <a
                href={`tel:${brand.phone}`}
                className="inline-flex items-center gap-2 hover:text-primary transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span>{brand.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors w-fit"
              >
                <MessageCircle className="w-3.5 h-3.5 text-accent-teal" />
                <span>WhatsApp: {brand.phoneDisplay}</span>
              </a>
              <div className="inline-flex items-center gap-2 text-muted">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{t(brand.city)}</span>
              </div>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-ink mb-3">
              {lang === 'hi' ? 'मुख्य पृष्ठ' : 'Explore'}
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-primary transition-colors font-medium text-ink/80 inline-flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-ink mb-3">
              {lang === 'hi' ? 'डिजिटल समुदाय' : 'Community Channels'}
            </h4>
            <ul className="space-y-2.5">
              {experience.communityBadges.map((c, i) => (
                <li key={i}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-cream/60 border border-border hover:border-primary/40 hover:bg-surface transition-all"
                  >
                    <span className="font-semibold text-ink">{t(c.platform)}</span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-surface border border-border text-primary font-bold">
                      {c.followers}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Powered by mybooksx */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p className="text-muted leading-relaxed">{t(footer.copyright)}</p>
            <p className="text-xs text-muted">
              {lang === 'hi' ? 'निर्मित एवं संचालित:' : 'Powered by'}{' '}
              <a
                href="https://mybooksx.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:text-primary-hover underline underline-offset-4 inline-flex items-center gap-1 transition-colors"
              >
                <span>mybooksx</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-surface border border-border text-ink hover:border-primary hover:text-primary transition-colors shadow-soft"
            aria-label="Back to Top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
