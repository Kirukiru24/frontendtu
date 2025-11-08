import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Example using lucide-react for icons

const navLinks = [
  { title: 'Home', url: '/' },
  { title: 'Features', url: '/features' },
  { title: 'Pricing', url: '/pricing' },
  { title: 'Contact', url: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl border border-gra-200 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border border-gray-400 justify-between items-center h-16">
          
          {/* Logo / Brand Name */}
          <div className="flex-shrink-0 border border-gray-400">
            <a href="/" className="text-2xl font-bold text-gray-900 hover:text-green-600 transition-colors duration-300">
              MyBrand
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center border border-gray-400">
            {navLinks.map((link) => (
              <a 
                key={link.title}
                href={link.url} 
                className="text-gray-600 hover:text-indigo-600 text-lg font-medium transition-colors duration-300"
              >
                {link.title}
              </a>
            ))}
            
            {/* CTA Button for Desktop */}
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-colors duration-300 shadow-md">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger/X Icon) */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 hover:text-indigo-600 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Conditional Rendering) */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 overflow-hidden'}`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a 
              key={link.title}
              href={link.url}
              className="block text-gray-700 hover:bg-gray-100 hover:text-indigo-600 px-3 py-2 rounded-md text-base font-medium transition-colors duration-300"
              onClick={toggleMenu} // Close menu on link click
            >
              {link.title}
            </a>
          ))}
          
          {/* CTA Button for Mobile */}
          <button className="w-full bg-indigo-600 text-white px-3 py-2 mt-2 rounded-lg text-base font-medium hover:bg-indigo-700 transition-colors duration-300 shadow-md">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;