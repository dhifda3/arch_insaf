import React from 'react'
import { Layout } from '../components/Layout'
import { ProjectCard } from '../components/ProjectCard'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, CheckIcon } from 'lucide-react'

export function Home() {
  const featuredProjects = [
    {
      id: '01',
      title: 'Glass Pavilion',
      category: 'Commercial',
      location: 'New York, NY',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80',
      featured: true,
    },
    {
      id: '02',
      title: 'Concrete House',
      category: 'Residential',
      location: 'Los Angeles, CA',
      imageUrl: 'https://images.unsplash.com/photo-1600607687644-c7f34bc94fef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      featured: true,
    },
    {
      id: '03',
      title: 'Urban Loft',
      category: 'Interior',
      location: 'Chicago, IL',
      imageUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      featured: true,
    },
  ]

  const services = [
    'Architectural Design',
    'Interior Design',
    'Urban Planning',
    'Sustainable Design',
  ]

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen bg-black flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80"
            alt="Architecture"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">
            Creating Spaces
            <br />
            That Inspire
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/80">
            Award-winning architectural design that transforms visions into reality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/projects"
              className="bg-white text-black px-8 py-4 hover:bg-white/90 transition-colors inline-flex items-center"
            >
              View Our Work
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
            <Link
              to="/contact"
              className="border border-white text-white px-8 py-4 hover:bg-white hover:text-black transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-[#f5f0e6]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-black">
              About ARCHIFORM
            </h2>
            <p className="text-xl text-black/80 mb-12 leading-relaxed">
              Since 2005, we've been creating innovative architectural solutions that blend 
              creativity with functionality. Our team of experienced architects and designers 
              work closely with clients to bring their vision to life, from concept to completion.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-serif text-black mb-2">18+</div>
                <div className="text-black/60">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif text-black mb-2">150+</div>
                <div className="text-black/60">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif text-black mb-2">25+</div>
                <div className="text-black/60">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-black">
              Featured Projects
            </h2>
            <p className="text-xl text-black/60 max-w-2xl mx-auto">
              Explore some of our most innovative and inspiring architectural achievements
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                category={project.category}
                location={project.location}
                imageUrl={project.imageUrl}
                featured={project.featured}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center bg-black text-white px-8 py-4 hover:bg-black/80 transition-colors"
            >
              View All Projects
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              Our Services
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Comprehensive architectural and design services to meet all your needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service} className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckIcon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-medium mb-2">{service}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center bg-white text-black px-8 py-4 hover:bg-white/90 transition-colors"
            >
              Learn More
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#f5f0e6]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-black">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-black/80 mb-8">
              Let's discuss how we can bring your architectural vision to life. 
              Our team is ready to collaborate with you on your next project.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center bg-black text-white px-8 py-4 hover:bg-black/80 transition-colors"
            >
              Schedule a Consultation
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
