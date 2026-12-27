import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, MapPin, Send } from 'lucide-react'
import { BOOKING_URL, SOCIAL_LINKS } from '../data/siteContent'

interface FormState {
  name: string
  email: string
  phone: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle')

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief note about your goals.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    window.setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', message: '' })
      setErrors({})
    }, 550)
  }

  return (
    <section
      id="contact"
      className="relative bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#1a4c8f]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1a4c8f]">
                  Contact Us
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-[#12151c] sm:text-5xl">
                DROP US A LINE.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#555c68] sm:text-lg">
                Have a question about physical therapy, 1-on-1 coaching, or
                getting started? Send a message below or book your assessment
                directly.
              </p>

              <div className="mt-8 space-y-4 border-t border-black/10 pt-8">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#1a4c8f] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#12151c]">
                      Dallas, TX, USA
                    </p>
                    <p className="text-xs text-[#555c68]">
                      In-person &amp; remote coaching available
                    </p>
                  </div>
                </div>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1a4c8f] hover:text-[#0b2b55] transition-colors pt-2"
                >
                  <span>Book Your Free Health &amp; Movement Assessment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 lg:mt-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#555c68]">
                Connect With Us
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-[#12151c] transition-all hover:border-[#1a4c8f] hover:bg-[#1a4c8f] hover:text-white"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-black/8 bg-[#f8f7f4] p-6 sm:p-10 lg:p-12">
              {status === 'sent' ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#1a4c8f]" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#12151c]">
                    Message Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#555c68]">
                    Thank you for reaching out to Dr. Nick Pippert. If you’d
                    like to schedule right away, you can also book your
                    assessment directly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#12151c] hover:border-[#1a4c8f]"
                    >
                      Send Another Message
                    </button>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1a4c8f] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#0b2b55]"
                    >
                      <span>Book Assessment</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#12151c]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#12151c] placeholder:text-[#555c68]/50 focus:border-[#1a4c8f] focus:outline-none focus:ring-2 focus:ring-[#1a4c8f]/15"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-[#12151c]"
                      >
                        Email <span className="text-[#1a4c8f]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#12151c] placeholder:text-[#555c68]/50 focus:border-[#1a4c8f] focus:outline-none focus:ring-2 focus:ring-[#1a4c8f]/15"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#12151c]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="(555) 123-4567"
                      className="mt-2 w-full rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#12151c] placeholder:text-[#555c68]/50 focus:border-[#1a4c8f] focus:outline-none focus:ring-2 focus:ring-[#1a4c8f]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#12151c]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell Nick what you're working through or what you'd love to get back to..."
                      className="mt-2 w-full resize-none rounded-xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#12151c] placeholder:text-[#555c68]/50 focus:border-[#1a4c8f] focus:outline-none focus:ring-2 focus:ring-[#1a4c8f]/15"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#1a4c8f] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(26,76,143,0.24)] transition-all hover:bg-[#0b2b55] disabled:opacity-60"
                  >
                    <span>
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
