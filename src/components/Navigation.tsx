import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            THE IDEA <span className="text-gray-400">COMPANY</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-white transition-colors">
              Home
            </a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#programs" className="text-gray-300 hover:text-white transition-colors">
              Programs
            </a>
            <a href="#ideas-lab" className="text-gray-300 hover:text-white transition-colors">
              Ideas Lab
            </a>
            <a href="#mentors" className="text-gray-300 hover:text-white transition-colors">
              Mentors
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#home" className="block text-gray-300 hover:text-white transition-colors">
              Home
            </a>
            <a href="#how-it-works" className="block text-gray-300 hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#programs" className="block text-gray-300 hover:text-white transition-colors">
              Programs
            </a>
            <a href="#ideas-lab" className="block text-gray-300 hover:text-white transition-colors">
              Ideas Lab
            </a>
            <a href="#mentors" className="block text-gray-300 hover:text-white transition-colors">
              Mentors
            </a>
            <a href="#contact" className="block text-gray-300 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
