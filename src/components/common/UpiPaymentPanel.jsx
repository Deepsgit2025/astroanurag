import React, { useEffect, useState } from 'react'
import { QrCode, Upload, Settings, IndianRupee, Smartphone, CheckCircle2, Trash2 } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const PRESET_PRICES = [501, 1100, 2100, 5100]
const DEFAULT_UPI_ID = 'anuragtiwari@upi'

export default function UpiPaymentPanel({
  amount,
  onAmountChange,
  utr,
  onUtrChange,
  topicLabel,
  onRecordPayment,
}) {
  const { lang } = useLanguage()
  const [customQr, setCustomQr] = useState('')
  const [upiId, setUpiId] = useState(DEFAULT_UPI_ID)
  const [showAdmin, setShowAdmin] = useState(false)
  const [ledger, setLedger] = useState([])

  useEffect(() => {
    try {
      const savedQr = localStorage.getItem('astro_custom_qr_dataurl')
      const savedUpi = localStorage.getItem('astro_custom_upi_id')
      const savedLedger = localStorage.getItem('astro_payment_ledger')
      if (savedQr) setCustomQr(savedQr)
      if (savedUpi) setUpiId(savedUpi)
      if (savedLedger) setLedger(JSON.parse(savedLedger))
    } catch {
      // Ignore localStorage restrictions
    }
  }, [])

  const numericAmount = Math.max(0, Number(amount) || 0)
  const websiteCut = Math.round(numericAmount * 0.1 * 100) / 100
  const netPayout = Math.round((numericAmount - websiteCut) * 100) / 100

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId || DEFAULT_UPI_ID)}&pn=${encodeURIComponent(
    'Pt Anurag Tiwari'
  )}&am=${numericAmount > 0 ? numericAmount : 501}&cu=INR&tn=${encodeURIComponent(
    topicLabel || 'Vedic Consultation'
  )}`

  const generatedQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiUri
  )}`

  const handleQrUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : ''
      setCustomQr(dataUrl)
      try {
        localStorage.setItem('astro_custom_qr_dataurl', dataUrl)
      } catch {
        // Ignore quota errors
      }
    }
    reader.readAsDataURL(file)
  }

  const handleUpiIdSave = (val) => {
    setUpiId(val)
    try {
      localStorage.setItem('astro_custom_upi_id', val)
    } catch {
      // Ignore
    }
  }

  const handleClearQr = () => {
    setCustomQr('')
    try {
      localStorage.removeItem('astro_custom_qr_dataurl')
    } catch {
      // Ignore
    }
  }

  const handleRecordClick = () => {
    if (numericAmount <= 0) return
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      topic: topicLabel || 'Consultation',
      amount: numericAmount,
      cut10: websiteCut,
      net90: netPayout,
      utr: (utr || '').trim() || 'Pending UTR',
    }
    const nextLedger = [entry, ...ledger].slice(0, 25)
    setLedger(nextLedger)
    try {
      localStorage.setItem('astro_payment_ledger', JSON.stringify(nextLedger))
    } catch {
      // Ignore
    }
    if (onRecordPayment) onRecordPayment(entry)
  }

  const totalCutEarned = ledger.reduce((acc, item) => acc + (Number(item.cut10) || 0), 0)

  return (
    <div className="rounded-2xl border border-primary/30 bg-cream/60 p-4 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/15 text-primary">
            <QrCode className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
              {lang === 'hi' ? 'UPI QR भुगतान (10% वेबसाइट कट)' : 'UPI QR Payment & 10% Website Cut'}
            </h4>
            <p className="text-[11px] text-muted">
              {lang === 'hi'
                ? 'राशि दर्ज करें, QR स्कैन करें या अपना QR अपलोड करें'
                : 'Enter price, scan QR or upload your custom UPI QR'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAdmin((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-border text-[11px] font-semibold text-primary hover:bg-gold-light transition-colors cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>{showAdmin ? (lang === 'hi' ? 'बंद करें' : 'Close') : lang === 'hi' ? 'QR सेटिंग्स' : 'Upload QR'}</span>
        </button>
      </div>

      {/* Admin Custom QR Upload & 10% Ledger */}
      {showAdmin && (
        <div className="rounded-xl bg-surface border border-primary/30 p-3.5 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-ink">
              {lang === 'hi' ? 'कस्टम QR कोड और UPI सेटिंग्स' : 'Custom QR Upload & 10% Commission Ledger'}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-gold-light text-primary font-bold text-[11px]">
              10% Cut Total: ₹{totalCutEarned.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-primary bg-cream/50 text-primary font-semibold cursor-pointer hover:bg-gold-light/60">
              <Upload className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'QR इमेज अपलोड करें' : 'Upload QR Image'}</span>
              <input type="file" accept="image/*" onChange={handleQrUpload} className="hidden" />
            </label>

            <input
              type="text"
              value={upiId}
              onChange={(e) => handleUpiIdSave(e.target.value)}
              placeholder="yourname@upi"
              className="px-3 py-2 rounded-xl border border-border bg-cream/40 text-ink text-xs focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {customQr && (
            <button
              type="button"
              onClick={handleClearQr}
              className="inline-flex items-center gap-1 text-[11px] text-accent-rose font-semibold hover:underline cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>{lang === 'hi' ? 'अपलोड किया QR हटाएं' : 'Remove uploaded QR'}</span>
            </button>
          )}

          {ledger.length > 0 && (
            <div className="max-h-28 overflow-y-auto border-t border-border pt-2 space-y-1">
              {ledger.slice(0, 5).map((item) => (
                <div key={item.id} className="flex items-center justify-between text-[11px] text-muted">
                  <span className="truncate max-w-[140px]">
                    {item.date} • {item.utr}
                  </span>
                  <span className="font-semibold text-ink">
                    ₹{item.amount} <span className="text-primary">(Cut: ₹{item.cut10})</span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price Presets + Custom Amount Input */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-muted">
          {lang === 'hi' ? 'परामर्श शुल्क / राशि (₹)' : 'Enter Consultation Price (₹)'}
        </label>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_PRICES.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onAmountChange(String(p))}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                Number(amount) === p
                  ? 'bg-primary text-white border-primary'
                  : 'bg-surface text-ink border-border hover:border-primary'
              }`}
            >
              ₹{p.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
        <div className="relative">
          <IndianRupee className="w-4 h-4 text-primary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            placeholder="501"
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border text-ink text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Live 10% Website Cut Breakdown + Scannable QR */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-surface rounded-xl border border-border p-3">
        <div className="sm:col-span-5 flex flex-col items-center">
          <div className="w-36 h-36 rounded-xl border border-border bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-sm">
            <img
              src={customQr || generatedQrUrl}
              alt="UPI Payment QR Code"
              className="w-full h-full object-contain"
            />
          </div>
          <a
            href={upiUri}
            className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-light text-primary text-[11px] font-bold hover:bg-primary hover:text-white transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'UPI ऐप से भुगतान करें' : 'Open UPI App'}</span>
          </a>
        </div>

        <div className="sm:col-span-7 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-cream border border-border space-y-1.5">
            <div className="flex justify-between text-muted">
              <span>{lang === 'hi' ? 'कुल राशि (Gross)' : 'Total Price'}</span>
              <span className="font-bold text-ink">₹{numericAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-primary font-semibold">
              <span>{lang === 'hi' ? 'वेबसाइट कट (10%)' : 'Website Cut (10%)'}</span>
              <span>₹{websiteCut.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-bold border-t border-border pt-1">
              <span>{lang === 'hi' ? 'नेट प्राप्त राशि (90%)' : 'Net Payout (90%)'}</span>
              <span>₹{netPayout.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <input
            type="text"
            value={utr}
            onChange={(e) => onUtrChange(e.target.value)}
            placeholder={lang === 'hi' ? '12-अंकीय UPI / UTR नंबर दर्ज करें' : 'Enter 12-digit UPI Ref / UTR'}
            className="w-full px-3 py-2 rounded-xl bg-cream/40 border border-border text-ink text-xs focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <button
            type="button"
            onClick={handleRecordClick}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'भुगतान दर्ज करें (10% कट सेव)' : 'Save Payment & 10% Cut'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
