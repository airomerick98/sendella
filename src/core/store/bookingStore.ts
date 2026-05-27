import { create } from 'zustand'
import type { Service, ServiceSpecialist } from '@/core/types/service'
import type { GuestInfo, TimeSlot } from '@/core/types/appointment'

export type BookingStep = 'service' | 'schedule' | 'guest' | 'summary'

interface BookingState {
  step: BookingStep
  selectedService: Service | null
  selectedSpecialist: ServiceSpecialist | null // null = cualquiera
  selectedDate: Date | null
  selectedSlot: TimeSlot | null
  guestInfo: GuestInfo | null
  isGuestVerified: boolean

  setStep: (step: BookingStep) => void
  selectService: (service: Service) => void
  selectSpecialist: (specialist: ServiceSpecialist | null) => void
  selectDate: (date: Date | null) => void
  selectSlot: (slot: TimeSlot) => void
  setGuestInfo: (info: GuestInfo) => void
  setGuestVerified: (verified: boolean) => void
  reset: () => void
}

const initialState = {
  step: 'service' as BookingStep,
  selectedService: null,
  selectedSpecialist: null,
  selectedDate: null,
  selectedSlot: null,
  guestInfo: null,
  isGuestVerified: false,
}

export const useBookingStore = create<BookingState>((set) => ({
  ...initialState,

  setStep: (step) => set({ step }),

  selectService: (service) =>
    set({
      selectedService: service,
      selectedSpecialist: null,
      selectedDate: null,
      selectedSlot: null,
    }),

  selectSpecialist: (specialist) =>
    set({ selectedSpecialist: specialist, selectedDate: null, selectedSlot: null }),

  selectDate: (date) => set({ selectedDate: date, selectedSlot: null }),

  selectSlot: (slot) => set({ selectedSlot: slot }),

  setGuestInfo: (info) => set({ guestInfo: info }),

  setGuestVerified: (verified) => set({ isGuestVerified: verified }),

  reset: () => set(initialState),
}))
