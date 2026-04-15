'use client'

import { useState } from 'react'
import Link from 'next/link'

type Props = {
  kittenName: string
  depositAmount: number
  kittenId: string
}

type FormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  city: string
  state: string
  hasKids: string
  hasPets: string
  petDetails: string
  homeType: string
  experience: string
  whyMaine: string
  agreeContract: boolean
  agreeIndoor: boolean
  agreeSpayNeuter: boolean
  // Mock payment
  cardName: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
}

const INITIAL: FormData = {
  firstName: '', lastName: '', email: '', phone: '',
  city: '', state: '',
  hasKids: '', hasPets: '', petDetails: '', homeType: '', experience: '',
  whyMaine: '',
  agreeContract: false, agreeIndoor: false, agreeSpayNeuter: false,
  cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '',
}

type Step = 'applicant' | 'home' | 'payment' | 'success'

export default function ReservationForm({ kittenName, depositAmount, kittenId }: Props) {
  const [step, setStep] = useState<Step>('applicant')
  const [form, setForm] = useState<FormData>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validateApplicant() {
    const e: typeof errors = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.phone.trim()) e.phone = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateHome() {
    const e: typeof errors = {}
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!form.homeType) e.homeType = 'Required'
    if (!form.whyMaine.trim()) e.whyMaine = 'Required'
    if (!form.agreeContract) e.agreeContract = 'You must agree to the contract'
    if (!form.agreeIndoor) e.agreeIndoor = 'Indoor-only policy required'
    if (!form.agreeSpayNeuter) e.agreeSpayNeuter = 'Required for pet kittens'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validatePayment() {
    const e: typeof errors = {}
    if (!form.cardName.trim()) e.cardName = 'Required'
    const cleaned = form.cardNumber.replace(/\s/g, '')
    if (!cleaned || cleaned.length < 13) e.cardNumber = 'Enter a valid card number'
    if (!form.cardExpiry.match(/^\d{2}\/\d{2}$/)) e.cardExpiry = 'MM/YY format'
    if (!form.cardCvc.match(/^\d{3,4}$/)) e.cardCvc = '3–4 digits'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleNext() {
    if (step === 'applicant' && validateApplicant()) setStep('home')
    else if (step === 'home' && validateHome()) setStep('payment')
    else if (step === 'payment' && validatePayment()) setStep('success')
  }

  function formatCard(val: string) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  }

  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  }

  if (step === 'success') {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-3">
          You&apos;re reserved!
        </h2>
        <p className="text-stone-600 mb-2">
          Thank you, {form.firstName}! Your ${depositAmount} deposit for <strong>{kittenName}</strong> has been received.
        </p>
        <p className="text-stone-500 text-sm mb-8">
          We&apos;ll be in touch at {form.email} with next steps and your reservation confirmation.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-stone-600 mb-8 text-left">
          <p className="font-medium text-stone-800 mb-1">What happens next?</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>You&apos;ll receive a confirmation email within 24 hours.</li>
            <li>We&apos;ll send you the adoption contract to review and sign.</li>
            <li>We&apos;ll send weekly kitten updates as your baby grows!</li>
            <li>Remaining balance is due at pickup.</li>
          </ol>
        </div>
        <Link href="/litters" className="text-amber-700 font-medium hover:underline text-sm">
          ← Back to Litters
        </Link>
        <p className="text-xs text-stone-400 mt-6">
          ⚠️ This is a demo — no real payment was processed and no reservation was created.
        </p>
      </div>
    )
  }

  const stepIndex = { applicant: 1, home: 2, payment: 3, success: 4 }[step]

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {(['applicant', 'home', 'payment'] as Step[]).map((s, i) => {
          const idx = i + 1
          const done = stepIndex > idx
          const active = stepIndex === idx
          return (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold ${
                done ? 'bg-emerald-500 text-white' : active ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-400'
              }`}>
                {done ? '✓' : idx}
              </div>
              <span className={`text-xs ${active ? 'text-stone-800 font-medium' : 'text-stone-400'}`}>
                {s === 'applicant' ? 'About You' : s === 'home' ? 'Your Home' : 'Payment'}
              </span>
              {i < 2 && <div className="w-6 h-px bg-stone-200 mx-1" />}
            </div>
          )
        })}
      </div>

      {/* Step 1: Applicant */}
      {step === 'applicant' && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold text-stone-900 mb-4">About You</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="First Name" error={errors.firstName}>
              <input className={input(errors.firstName)} value={form.firstName} onChange={set('firstName')} placeholder="Jane" />
            </Field>
            <Field label="Last Name" error={errors.lastName}>
              <input className={input(errors.lastName)} value={form.lastName} onChange={set('lastName')} placeholder="Smith" />
            </Field>
          </div>
          <Field label="Email" error={errors.email}>
            <input type="email" className={input(errors.email)} value={form.email} onChange={set('email')} placeholder="jane@example.com" />
          </Field>
          <Field label="Phone" error={errors.phone}>
            <input type="tel" className={input(errors.phone)} value={form.phone} onChange={set('phone')} placeholder="(555) 000-0000" />
          </Field>
          <Field label="Maine Coon experience" error={undefined}>
            <select className={input()} value={form.experience} onChange={set('experience')}>
              <option value="">Select…</option>
              <option value="first">First cat ever</option>
              <option value="cats">Have / had cats before</option>
              <option value="maine">Have owned Maine Coons before</option>
            </select>
          </Field>
        </div>
      )}

      {/* Step 2: Home life */}
      {step === 'home' && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold text-stone-900 mb-4">Your Home</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="City" error={errors.city}>
              <input className={input(errors.city)} value={form.city} onChange={set('city')} placeholder="Austin" />
            </Field>
            <Field label="State" error={errors.state}>
              <input className={input(errors.state)} value={form.state} onChange={set('state')} placeholder="TX" maxLength={2} />
            </Field>
          </div>
          <Field label="Home type" error={errors.homeType}>
            <select className={input(errors.homeType)} value={form.homeType} onChange={set('homeType')}>
              <option value="">Select…</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="condo">Condo / Townhouse</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Children in home?" error={undefined}>
            <select className={input()} value={form.hasKids} onChange={set('hasKids')}>
              <option value="">Select…</option>
              <option value="no">No children</option>
              <option value="older">Older children (8+)</option>
              <option value="young">Young children (under 8)</option>
            </select>
          </Field>
          <Field label="Other pets?" error={undefined}>
            <select className={input()} value={form.hasPets} onChange={set('hasPets')}>
              <option value="">Select…</option>
              <option value="no">No other pets</option>
              <option value="cats">Other cats</option>
              <option value="dogs">Dogs</option>
              <option value="both">Both cats and dogs</option>
              <option value="other">Other</option>
            </select>
          </Field>
          {form.hasPets && form.hasPets !== 'no' && (
            <Field label="Tell us about your other pets" error={undefined}>
              <textarea className={input()} value={form.petDetails} onChange={set('petDetails')} rows={2} placeholder="Breed, age, temperament…" />
            </Field>
          )}
          <Field label="Why a Maine Coon?" error={errors.whyMaine}>
            <textarea
              className={input(errors.whyMaine)}
              value={form.whyMaine}
              onChange={set('whyMaine')}
              rows={3}
              placeholder="Tell us what drew you to the breed…"
            />
          </Field>
          <div className="space-y-3 pt-2">
            <CheckboxField
              label="I agree to review and sign the adoption contract"
              checked={form.agreeContract}
              onChange={set('agreeContract')}
              error={errors.agreeContract}
            />
            <CheckboxField
              label="I will keep this cat as an indoor-only cat"
              checked={form.agreeIndoor}
              onChange={set('agreeIndoor')}
              error={errors.agreeIndoor}
            />
            <CheckboxField
              label="I will spay/neuter this kitten by 12 months (pet pricing)"
              checked={form.agreeSpayNeuter}
              onChange={set('agreeSpayNeuter')}
              error={errors.agreeSpayNeuter}
            />
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 'payment' && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold text-stone-900 mb-1">Payment</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800 mb-4">
            ⚠️ <strong>Demo mode:</strong> No real payment will be processed. Enter any valid-looking card number.
          </div>
          <Field label="Name on card" error={errors.cardName}>
            <input className={input(errors.cardName)} value={form.cardName} onChange={set('cardName')} placeholder="Jane Smith" />
          </Field>
          <Field label="Card number" error={errors.cardNumber}>
            <input
              className={`${input(errors.cardNumber)} font-mono tracking-widest`}
              value={form.cardNumber}
              onChange={(e) => setForm((p) => ({ ...p, cardNumber: formatCard(e.target.value) }))}
              placeholder="4242 4242 4242 4242"
              maxLength={19}
              inputMode="numeric"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Expiry (MM/YY)" error={errors.cardExpiry}>
              <input
                className={`${input(errors.cardExpiry)} font-mono`}
                value={form.cardExpiry}
                onChange={(e) => setForm((p) => ({ ...p, cardExpiry: formatExpiry(e.target.value) }))}
                placeholder="12/27"
                maxLength={5}
                inputMode="numeric"
              />
            </Field>
            <Field label="CVC" error={errors.cardCvc}>
              <input
                className={`${input(errors.cardCvc)} font-mono`}
                value={form.cardCvc}
                onChange={(e) => setForm((p) => ({ ...p, cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                placeholder="123"
                maxLength={4}
                inputMode="numeric"
              />
            </Field>
          </div>
          <div className="pt-2 text-sm text-stone-500 flex items-center gap-2">
            <span>🔒</span>
            <span>Your payment info is encrypted and secure. (Demo only — not really.)</span>
          </div>
        </div>
      )}

      {/* Nav buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
        {step !== 'applicant' ? (
          <button
            onClick={() => setStep(step === 'home' ? 'applicant' : 'home')}
            className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
          >
            ← Back
          </button>
        ) : <div />}
        <button
          onClick={handleNext}
          className="bg-amber-700 text-white font-semibold px-8 py-3 rounded-full hover:bg-amber-800 transition-colors"
        >
          {step === 'payment' ? `Pay $${depositAmount} Deposit` : 'Continue →'}
        </button>
      </div>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function input(error?: string) {
  return `w-full border rounded-lg px-3 py-2 text-sm text-stone-900 outline-none transition-colors focus:ring-2 focus:ring-amber-400 ${
    error ? 'border-red-400 bg-red-50' : 'border-stone-300 bg-white'
  }`
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-stone-700 mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}

function CheckboxField({
  label, checked, onChange, error,
}: {
  label: string
  checked: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}) {
  return (
    <div>
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="mt-0.5 w-4 h-4 rounded accent-amber-600"
        />
        <span className="text-sm text-stone-700">{label}</span>
      </label>
      {error && <p className="text-xs text-red-500 mt-1 ml-7">{error}</p>}
    </div>
  )
}
