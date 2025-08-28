import React, { useState } from 'react'
import { Layout } from '../components/Layout'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeftIcon,
  MapPinIcon,
  CalendarIcon,
  ArrowRightIcon,
  XIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react'
// Mock project data
const projectsData = [
  {
    id: '01',
    title: 'Glass Pavilion',
    category: 'Commercial',
    location: 'New York, NY',
    year: '2022',
    client: 'NYC Development Corp',
    architect: 'Jane Smith',
    area: '5,200 sq ft',
    description:
      'The Glass Pavilion is a landmark commercial building featuring a transparent facade that blurs the boundaries between interior and exterior spaces. Designed with sustainability in mind, the structure incorporates advanced glazing technologies to maximize natural light while minimizing heat gain.',
    challenge:
      "The primary challenge was creating a fully transparent structure that would maintain thermal comfort in New York's variable climate, while providing an iconic presence in the urban landscape.",
    solution:
      'Our team developed a custom double-skin facade system with integrated shading elements that respond automatically to changing weather conditions. The structural system uses minimal steel supports to create an almost floating appearance.',
    imageUrl:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687120-9e4abefd7e85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab8e317f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: '02',
    title: 'Concrete House',
    category: 'Residential',
    location: 'Los Angeles, CA',
    year: '2021',
    client: 'Private Client',
    architect: 'Robert Johnson',
    area: '4,800 sq ft',
    description:
      'The Concrete House is a minimalist residential project that celebrates the raw beauty of concrete. Set against the hills of Los Angeles, this home creates a dialogue between built form and natural landscape, with expansive views and seamless indoor-outdoor connections.',
    challenge:
      "The site's steep topography presented significant design and construction challenges, requiring innovative structural solutions to minimize excavation while maximizing views and natural light.",
    solution:
      'We developed a cascading series of concrete volumes that step down the hillside, creating multiple terraced living spaces. The thermal mass of the concrete helps regulate temperature, while strategic openings frame specific views and create dramatic light conditions throughout the day.',
    imageUrl:
      'https://images.unsplash.com/photo-1600607687644-c7f34bc94fef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566752447-f5069c0377c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607687370-eb81c83e9dc9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: '03',
    title: 'Urban Loft',
    category: 'Interior',
    location: 'Chicago, IL',
    year: '2022',
    client: 'Urban Living LLC',
    architect: 'Sarah Williams',
    area: '2,200 sq ft',
    description:
      "This Urban Loft transformation reimagines a former industrial space into a sophisticated residential dwelling. The design preserves the character of the original structure while introducing contemporary elements that enhance livability and reflect the client's lifestyle.",
    challenge:
      'Balancing the preservation of industrial character with the need for comfortable, functional living spaces required careful consideration of spatial organization, materials, and lighting.',
    solution:
      'We maintained the open plan and high ceilings while introducing a series of flexible partitions that define different zones without disrupting the flow of space. Original brick walls and timber beams were restored and complemented by sleek, modern insertions that create a harmonious dialogue between old and new.',
    imageUrl:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: '04',
    title: 'City Square',
    category: 'Urban Planning',
    location: 'Boston, MA',
    year: '2020',
    client: 'Boston City Council',
    architect: 'Urban Design Team',
    area: '32,000 sq ft',
    description:
      'City Square is a public space revitalization project that transforms an underutilized urban area into a vibrant community hub. The design prioritizes pedestrian experience, sustainable landscaping, and flexible programming to accommodate a variety of civic activities.',
    challenge:
      'Reimagining a car-dominated space as a pedestrian-friendly environment while addressing complex infrastructure requirements and diverse stakeholder interests.',
    solution:
      'Our design reclaims space from vehicles and creates a series of interconnected plazas with native plantings, water features, and flexible seating. The square incorporates sustainable stormwater management and uses locally sourced materials to reduce environmental impact.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566752734-28323aa444c6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: '05',
    title: 'Skyline Tower',
    category: 'Commercial',
    location: 'Miami, FL',
    year: '2021',
    client: 'Atlantic Developments',
    architect: 'Michael Chen',
    area: '78,000 sq ft',
    description:
      "Skyline Tower is a mixed-use high-rise that redefines Miami's urban silhouette. The building combines office space, luxury apartments, and retail within a sculptural form that responds to climate, views, and urban context.",
    challenge:
      "Creating a high-performance building envelope that would withstand hurricane-force winds while providing occupant comfort and minimizing energy consumption in Miami's hot, humid climate.",
    solution:
      "The tower's distinctive form evolved from extensive environmental analysis, with a facade system that varies in response to solar orientation. Integrated shading devices, high-performance glazing, and operable windows work together to optimize comfort while reducing reliance on mechanical systems.",
    imageUrl:
      'https://images.unsplash.com/photo-1600566753051-f0b4ae0abd4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607687166-49d13c9e01c9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
  {
    id: '06',
    title: 'Minimalist Villa',
    category: 'Residential',
    location: 'Seattle, WA',
    year: '2022',
    client: 'Private Client',
    architect: 'David Lee',
    area: '3,800 sq ft',
    description:
      'This Minimalist Villa embraces simplicity and precision, creating serene living spaces that frame views of the surrounding landscape. The design employs a restrained material palette and careful detailing to achieve a sense of refined elegance.',
    challenge:
      'Achieving simplicity in design requires meticulous attention to detail and proportion. The project demanded precision in both design and construction to realize the minimalist aesthetic.',
    solution:
      'We developed a rigorous design language based on a limited palette of materials—concrete, glass, wood, and steel—with careful attention to joints, transitions, and lighting. The house is organized around a central courtyard that brings natural light deep into the plan while providing a protected outdoor space.',
    imageUrl:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600566752269-bc0a2cafd5be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    ],
  },
]
export function ProjectDetails() {
  const { id } = useParams<{
    id: string
  }>()
  const project = projectsData.find((p) => p.id === id)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const openModal = (index: number) => {
    setCurrentImageIndex(index)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden' // Prevent scrolling when modal is open
  }
  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = 'auto' // Re-enable scrolling
  }
  const navigateImage = (direction: 'prev' | 'next') => {
    if (!project) return
    if (direction === 'prev') {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? project.galleryImages.length - 1 : prevIndex - 1,
      )
    } else {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === project.galleryImages.length - 1 ? 0 : prevIndex + 1,
      )
    }
  }
  if (!project) {
    return (
      <Layout>
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-serif mb-6">Project not found</h1>
          <Link to="/projects" className="inline-flex items-center text-black">
            <ArrowLeftIcon size={20} className="mr-2" />
            Back to Projects
          </Link>
        </div>
      </Layout>
    )
  }
  return (
    <Layout>
      <div className="bg-[#f5f0e6] min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[70vh] bg-black">
          <div className="absolute inset-0">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="container mx-auto px-6 relative h-full flex flex-col justify-end pb-12">
            <div className="max-w-3xl text-[#f5f0e6]">
              <Link
                to="/projects"
                className="inline-flex items-center text-[#f5f0e6]/80 hover:text-[#f5f0e6] mb-4"
              >
                <ArrowLeftIcon size={18} className="mr-2" />
                Back to Projects
              </Link>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-4 items-center text-[#f5f0e6]/80">
                <span className="inline-flex items-center">
                  <MapPinIcon size={16} className="mr-1" />
                  {project.location}
                </span>
                <span className="inline-flex items-center">
                  <CalendarIcon size={16} className="mr-1" />
                  {project.year}
                </span>
                <span>{project.category}</span>
              </div>
            </div>
          </div>
        </section>
        {/* Project Details */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-serif mb-6 text-black">
                  About the Project
                </h2>
                <p className="text-black/80 mb-8">{project.description}</p>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Challenge
                </h3>
                <p className="text-black/80 mb-8">{project.challenge}</p>
                <h3 className="text-xl font-medium mb-4 text-black">
                  Solution
                </h3>
                <p className="text-black/80 mb-8">{project.solution}</p>
              </div>
              <div className="border-l border-black pl-6">
                <h3 className="text-xl font-medium mb-6 text-black">
                  Project Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-black/60">Client</p>
                    <p className="text-black">{project.client}</p>
                  </div>
                  <div>
                    <p className="text-black/60">Location</p>
                    <p className="text-black">{project.location}</p>
                  </div>
                  <div>
                    <p className="text-black/60">Year</p>
                    <p className="text-black">{project.year}</p>
                  </div>
                  <div>
                    <p className="text-black/60">Architect</p>
                    <p className="text-black">{project.architect}</p>
                  </div>
                  <div>
                    <p className="text-black/60">Area</p>
                    <p className="text-black">{project.area}</p>
                  </div>
                  <div>
                    <p className="text-black/60">Category</p>
                    <p className="text-black">{project.category}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Gallery */}
        <section className="py-16 bg-black text-[#f5f0e6]">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl font-serif mb-10">Project Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="overflow-hidden cursor-pointer"
                  onClick={() => openModal(index)}
                >
                  <img
                    src={image}
                    alt={`${project.title} gallery image ${index + 1}`}
                    className="w-full h-[300px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Next Project */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="border-t border-black pt-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <h3 className="text-xl font-serif mb-2">
                    Ready to discuss your project?
                  </h3>
                  <p className="text-black/60 mb-6 md:mb-0">
                    Contact us to explore how we can bring your vision to life.
                  </p>
                </div>
                <div className="flex gap-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center bg-black text-[#f5f0e6] px-6 py-3 hover:bg-black/80 transition-colors"
                  >
                    Contact Us
                    <ArrowRightIcon size={20} className="ml-2" />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex items-center border border-black text-black px-6 py-3 hover:bg-black hover:text-[#f5f0e6] transition-colors"
                  >
                    All Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Image Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
            <div className="absolute inset-0" onClick={closeModal}></div>
            <button
              className="absolute top-6 right-6 text-white z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={closeModal}
            >
              <XIcon size={24} />
            </button>
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => navigateImage('prev')}
            >
              <ChevronLeftIcon size={40} />
            </button>
            <div className="relative z-10 w-full max-w-6xl h-full max-h-[80vh] flex items-center justify-center px-16">
              <img
                src={project.galleryImages[currentImageIndex]}
                alt={`${project.title} gallery image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                {currentImageIndex + 1} / {project.galleryImages.length}
              </p>
            </div>
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => navigateImage('next')}
            >
              <ChevronRightIcon size={40} />
            </button>
          </div>
        )}
      </div>
    </Layout>
  )
}
