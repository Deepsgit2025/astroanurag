import React, { createContext, useContext, useState, useCallback } from 'react'

const BookingContext = createContext({
  isOpen: false,
  defaultTopic: 'kundli',
  defaultNotes: '',
  openBooking: () => {},
  closeBooking: () => {},
})

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [defaultTopic, setDefaultTopic] = useState('kundli')
  const [defaultNotes, setDefaultNotes] = useState('')

  const openBooking = useCallback((options = {}) => {
    if (options.topic) setDefaultTopic(options.topic)
    else setDefaultTopic('kundli')
    if (options.notes) setDefaultNotes(options.notes)
    else setDefaultNotes('')
    setIsOpen(true)
  }, [])

  const closeBooking = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <BookingContext.Provider
      value={{ isOpen, defaultTopic, defaultNotes, openBooking, closeBooking }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  return useContext(BookingContext)
}
