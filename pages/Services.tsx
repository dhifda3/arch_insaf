import React from 'react'
import { Layout } from '../components/Layout'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, CheckIcon } from 'lucide-react'
export function Services() {
  const services = [
    {
      title: 'Architectural Design',
      description:
        'We create innovative architectural designs that respond to context, client needs, and environmental considerations.',
      image:
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      features: [
        'Concept development and ideation',
        'Schematic design and development',
        'Construction documentation',
        'Permitting assistance',
        'Construction administration',
      ],
    },
    {
      title: 'Interior Design',
      description:
        'We craft interior spaces that enhance the architectural concept and create meaningful experiences for users.',
      image:
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      features: [
        'Space planning and layouts',
        'Material and finish selections',
        'Custom furniture design',
        'Lighting design',
        'Art and accessory curation',
      ],
    },
    {
      title: 'Urban Planning',
      description:
        'Our urban design approach creates sustainable, vibrant communities that respond to social, economic, and environmental factors.',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      features: [
        'Master planning',
        'Site analysis and feasibility studies',
        'Public space design',
        'Sustainable urban development',
        'Community engagement',
      ],
    },
    {
      title: 'Sustainable Design',
      description:
        'We integrate sustainable principles into all our projects, creating environmentally responsible and resource-efficient buildings.',
      image:
        'https://images.unsplash.com/photo-1600607687644-c7f34bc94fef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      features: [
        'Passive design strategies',
        'Energy modeling and analysis',
        'Sustainable material selection',
        'LEED and WELL certification',
        'Renewable energy integration',
      ],
    },
  ]
  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-2 text-black">
            Our Services
          </h1>
          <p className="text-black/60 text-xl mb-16 max-w-3xl">
            We offer a comprehensive range of architectural and design services
            to bring your vision to life, from initial concept to final
            construction.
          </p>
          {/* Services */}
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 ${index % 2 === 0 ? 'md:grid-cols-[2fr_3fr]' : 'md:grid-cols-[3fr_2fr] md:flex-row-reverse'} gap-12 items-center`}
              >
                <div
                  className={`order-2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}
                >
                  <h2 className="text-3xl font-serif mb-4 text-black">
                    {service.title}
                  </h2>
                  <p className="text-black/80 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <CheckIcon
                          size={18}
                          className="mr-2 text-black flex-shrink-0 mt-1"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`order-1 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
          {/* Process Section */}
          <div className="mt-24 border-t border-black pt-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-12 text-black text-center">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="border border-black p-6">
                <div className="text-3xl font-serif mb-4 text-black">01</div>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Discovery
                </h3>
                <p className="text-black/80">
                  We begin by understanding your vision, requirements, and
                  constraints through in-depth consultations.
                </p>
              </div>
              <div className="border border-black p-6">
                <div className="text-3xl font-serif mb-4 text-black">02</div>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Concept Design
                </h3>
                <p className="text-black/80">
                  We develop initial design concepts that respond to your brief
                  and the unique context of your project.
                </p>
              </div>
              <div className="border border-black p-6">
                <div className="text-3xl font-serif mb-4 text-black">03</div>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Development
                </h3>
                <p className="text-black/80">
                  We refine the selected concept into detailed designs,
                  including materials, systems, and technical solutions.
                </p>
              </div>
              <div className="border border-black p-6">
                <div className="text-3xl font-serif mb-4 text-black">04</div>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Delivery
                </h3>
                <p className="text-black/80">
                  We oversee the construction process to ensure the built result
                  faithfully reflects the design intent.
                </p>
              </div>
            </div>
          </div>
          {/* Call to Action */}
          <div className="mt-24 bg-black text-[#f5f0e6] p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-serif mb-6">
                Ready to start your project?
              </h2>
              <p className="text-[#f5f0e6]/80 mb-8">
                Contact us today to schedule a consultation with our team. We'll
                discuss your vision and how our services can help bring it to
                life.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-[#f5f0e6] text-black px-8 py-4 hover:bg-[#f5f0e6]/90 transition-colors"
              >
                Get in Touch
                <ArrowRightIcon size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
