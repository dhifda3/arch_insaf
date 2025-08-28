import React from 'react'
import { Link } from 'react-router-dom'
import { InstagramIcon, FacebookIcon, LinkedinIcon } from 'lucide-react'
export function Footer() {
  return (
    <footer className="bg-black text-[#f5f0e6] py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-serif mb-4">ARCHIFORM</h3>
            <p className="text-[#f5f0e6]/80 max-w-xs">
              Creating spaces that inspire. Award-winning architectural design
              since 2005.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-medium mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#f5f0e6]/70 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-[#f5f0e6]/70 transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#f5f0e6]/70 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#f5f0e6]/70 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-medium mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e6]/70 transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e6]/70 transition-colors">
                <FacebookIcon size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e6]/70 transition-colors">
                <LinkedinIcon size={20} />
              </a>
            </div>
            <address className="mt-4 not-italic text-[#f5f0e6]/80">
              123 Design Avenue
              <br />
              New York, NY 10001
              <br />
              info@archiform.com
            </address>
          </div>
        </div>
        <div className="border-t border-[#f5f0e6]/20 mt-8 pt-8 text-sm text-[#f5f0e6]/60">
          © {new Date().getFullYear()} ARCHIFORM. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
