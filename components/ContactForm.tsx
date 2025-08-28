import React, { useState } from 'react'
export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validate = () => {
    const nextErrors: { [key: string]: string } = {}
    if (!name.trim()) nextErrors.name = 'Please enter your name.'
    if (!email.trim()) nextErrors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email.'
    if (!subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!message.trim()) nextErrors.message = 'Please enter a message.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    try {
      // Placeholder: replace with real API call
      await new Promise((r) => setTimeout(r, 600))
      setIsSubmitted(true)
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setErrors({})
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-black mb-1"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full border border-black bg-transparent px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            required
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-black mb-1"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full border border-black bg-transparent px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>
      </div>
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-black mb-1"
        >
          Subject
        </label>
        <input
          type="text"
          id="subject"
          className="w-full border border-black bg-transparent px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          required
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1 text-sm text-red-600">{errors.subject}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-black mb-1"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          className="w-full border border-black bg-transparent px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          required
        ></textarea>
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message}</p>
        )}
      </div>
      <div>
        {isSubmitted && (
          <p role="status" className="mb-3 text-sm text-green-700">Thanks! Your message has been sent.</p>
        )}
        <button
          type="submit"
          className="bg-black text-[#f5f0e6] px-6 py-3 hover:bg-black/80 transition-colors disabled:opacity-60"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </button>
      </div>
    </form>
  )
}
