
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'products' | 'about' | 'contact') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
      isScrolled ? 'py-3 shadow-md border-b border-slate-100' : 'py-5 shadow-sm'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <div 
          className="text-2xl font-serif font-bold tracking-tight cursor-pointer flex items-center"
          onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
        >
          <span className="text-blue-600">Nayab</span>
          <span className="text-slate-300 mx-0.5">-</span>
          <span className="text-green-600">Asif</span>
          <span className="text-indigo-600 ml-0.5">.</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => onNavigate('home')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('products')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Shop
          </button>
          <button 
            onClick={() => onNavigate('about')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            About
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Contact
          </button>
          <button onClick={() => onNavigate('admin')}>
  Admin
</button>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-sm">
            Cart (0)
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-2xl text-slate-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 py-6 px-4 flex flex-col space-y-4 shadow-xl border-t border-slate-50 animate-fadeIn">
          <button 
            onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
            className="text-lg font-medium border-b border-slate-50 pb-2 text-left text-slate-700"
          >
            Home
          </button>
          <button 
            onClick={() => { onNavigate('products'); setIsMobileMenuOpen(false); }}
            className="text-lg font-medium border-b border-slate-50 pb-2 text-left text-slate-700"
          >
            Shop
          </button>
          <button 
            onClick={() => { onNavigate('about'); setIsMobileMenuOpen(false); }}
            className="text-lg font-medium border-b border-slate-50 pb-2 text-left text-slate-700"
          >
            About Us
          </button>
          <button 
            onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }}
            className="text-lg font-medium border-b border-slate-50 pb-2 text-left text-slate-700"
          >
            Contact
          </button>
          <button className="bg-indigo-600 text-white px-5 py-3 rounded-lg text-center font-medium">
            Cart (0)
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
