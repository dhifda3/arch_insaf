import React from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
interface ProjectCardProps {
  id: string
  title: string
  category: string
  location: string
  imageUrl: string
  featured?: boolean
}
export function ProjectCard({
  id,
  title,
  category,
  location,
  imageUrl,
  featured = false,
}: ProjectCardProps) {
  return (
    <div className={`group ${featured ? 'col-span-2 row-span-2' : ''}`}>
      <Link to={`/projects/${id}`}>
        <div className="relative overflow-hidden h-full">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <div className="p-6 w-full bg-[#f5f0e6]">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-black/60">{category}</p>
                  <h3 className="text-xl font-serif text-black">{title}</h3>
                  <p className="text-sm text-black/80">{location}</p>
                </div>
                <ArrowRightIcon size={20} className="text-black" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
