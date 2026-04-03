
import React from 'react';

interface FooterProps {
  onNavigate?: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div 
            className="text-2xl font-serif font-bold text-white cursor-pointer flex items-center" 
            onClick={() => onNavigate?.('home')}
          >
            <span className="text-blue-400">Nayab</span>
            <span className="text-slate-500 mx-0.5">-</span>
            <span className="text-green-400">Asif</span>
            <span className="text-indigo-500 ml-0.5">.</span>
          </div>
          <p className="text-sm leading-relaxed">
            Curating the finest premium essentials for the modern lifestyle. Quality craftsmanship meets contemporary design.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram text-xl"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-twitter text-xl"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-facebook text-xl"></i></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><button onClick={() => onNavigate?.('home')} className="hover:text-white transition-colors text-left">Home</button></li>
            <li><button onClick={() => onNavigate?.('products')} className="hover:text-white transition-colors text-left">Shop All</button></li>
            <li><button onClick={() => onNavigate?.('about')} className="hover:text-white transition-colors text-left">Our Story</button></li>
            <li><button onClick={() => onNavigate?.('contact')} className="hover:text-white transition-colors text-left">Contact Us</button></li>
            <li><button onClick={() => onNavigate?.('admin')} className="text-slate-600 hover:text-indigo-400 transition-colors text-left flex items-center mt-4">
              <i className="fas fa-lock text-[10px] mr-2"></i> Admin Portal
            </button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center">
              <i className="fas fa-envelope mr-3 text-indigo-400"></i>
              hello@nayab-asif.com
            </li>
            <li className="flex items-center">
              <i className="fas fa-phone mr-3 text-indigo-400"></i>
              +92 333 3120502
            </li>
            <li className="flex items-start">
              <i className="fas fa-map-marker-alt mr-3 mt-1 text-indigo-400"></i>
              123 Premium Ave, <br />Modern City, MC 94103
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 mt-20 pt-8 border-t border-slate-800 flex flex-col md:row items-center justify-between">
        <p className="text-xs text-slate-500">
          © 2024 Nayab-Asif Store. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
