import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { ProjectCard } from '../components/ProjectCard'
import { ArrowRightIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Residential', 'Commercial', 'Interior', 'Urban Planning']
  const projects = [
    {
      id: '01',
      title: 'Glass Pavilion',
      category: 'Commercial',
      location: 'New York, NY',
      imageUrl:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80',
    },
    {
      id: '02',
      title: 'Concrete House',
      category: 'Residential',
      location: 'Los Angeles, CA',
      imageUrl:
        'https://images.unsplash.com/photo-1600607687644-c7f34bc94fef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: '03',
      title: 'Urban Loft',
      category: 'Interior',
      location: 'Chicago, IL',
      imageUrl:
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: '04',
      title: 'City Square',
      category: 'Urban Planning',
      location: 'Boston, MA',
      imageUrl:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: '05',
      title: 'Skyline Tower',
      category: 'Commercial',
      location: 'Miami, FL',
      imageUrl:
        'https://images.unsplash.com/photo-1600566753051-f0b4ae0abd4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: '06',
      title: 'Minimalist Villa',
      category: 'Residential',
      location: 'Seattle, WA',
      imageUrl:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    },
  ]
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)
  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-2 text-black">
            Our Projects
          </h1>
          <p className="text-black/60 text-xl mb-12">
            Explore our architectural portfolio
          </p>
          {/* Filters */}
          <div className="mb-12 border-b border-black pb-4">
            <div className="flex flex-wrap gap-6">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={`text-sm px-4 py-2 ${activeFilter === filter ? 'bg-black text-[#f5f0e6]' : 'text-black hover:bg-black/5'}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                category={project.category}
                location={project.location}
                imageUrl={project.imageUrl}
              />
            ))}
          </div>
          {/* Call to Action */}
          <div className="mt-24 border border-black p-12 bg-[#f5f0e6]">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-serif mb-6 text-black">
                Have a project in mind?
              </h2>
              <p className="text-black/80 mb-8">
                We're always looking for new challenges and exciting
                collaborations. Whether you have a specific project in mind or
                just want to explore possibilities, our team is ready to discuss
                your architectural needs.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-black text-[#f5f0e6] px-8 py-4 hover:bg-black/80 transition-colors"
              >
                Contact Us
                <ArrowRightIcon size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
