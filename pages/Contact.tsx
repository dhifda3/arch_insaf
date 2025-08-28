import React from 'react'
import { Layout } from '../components/Layout'
import { ContactForm } from '../components/ContactForm'
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from 'lucide-react'
export function Contact() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-2 text-black">
            Contact
          </h1>
          <p className="text-black/60 text-xl mb-12">
            Get in touch with our team
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-serif mb-6 text-black">
                Send us a message
              </h2>
              <ContactForm />
            </div>
            <div>
              <h2 className="text-2xl font-serif mb-6 text-black">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPinIcon
                    size={24}
                    className="mr-4 text-black flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-medium mb-1">Address</h3>
                    <p className="text-black/80">
                      123 Design Avenue
                      <br />
                      New York, NY 10001
                      <br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <PhoneIcon
                    size={24}
                    className="mr-4 text-black flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-medium mb-1">Phone</h3>
                    <p className="text-black/80">+1 (212) 555-0123</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MailIcon
                    size={24}
                    className="mr-4 text-black flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p className="text-black/80">info@archiform.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ClockIcon
                    size={24}
                    className="mr-4 text-black flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-medium mb-1">Hours</h3>
                    <p className="text-black/80">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: By appointment
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-12 h-64 bg-black/10">
                {/* Map placeholder - would integrate a real map in production */}
                <div className="w-full h-full flex items-center justify-center border border-black">
                  <p className="text-black/60">Map Location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
