
import React from 'react';
import { TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onExploreClick: () => void;
}

const Home: React.FC<HomeProps> = ({ products, onProductClick, onExploreClick }) => {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero background" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block px-4 py-1.5 bg-indigo-600 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight">
              Elegance in <br />Every <span className="text-indigo-400 italic">Detail</span>.
            </h1>
            <p className="text-lg text-slate-200 font-light max-w-lg leading-relaxed">
              Discover our curated selection of premium lifestyle essentials designed for those who refuse to compromise on quality or aesthetics.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onExploreClick}
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105"
              >
                Explore Collection
              </button>
              <button className="border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
                Our Story
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <i className="fas fa-chevron-down text-white/50 text-xl"></i>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 space-y-4 md:space-y-0">
            <div>
              <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Selected Works</span>
              <h2 className="text-4xl font-serif mt-2">Featured Products</h2>
            </div>
            <button 
              onClick={onExploreClick}
              className="group text-slate-900 font-semibold flex items-center hover:text-indigo-600 transition-colors"
            >
              View all products 
              <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={onProductClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
            <img 
              src="public/asif photo 2.jpg" 
              alt="Quality craft" 
              className="relative z-10 rounded-2xl shadow-2xl "
            />
          </div>
          <div className="space-y-8">
            <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">Built to last, designed to inspire.</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              We believe that the objects we surround ourselves with should tell a story. Every piece in our collection is meticulously sourced and tested to ensure it meets our rigorous standards of craftsmanship and durability.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full"><i className="fas fa-check"></i></div>
                <span className="font-medium">Ethically sourced materials</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full"><i className="fas fa-check"></i></div>
                <span className="font-medium">24-month craftsmanship warranty</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full"><i className="fas fa-check"></i></div>
                <span className="font-medium">Carbon-neutral worldwide shipping</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Happy Customers</span>
            <h2 className="text-4xl font-serif mt-2">What they say about us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-slate-50 p-8 rounded-3xl relative">
                <div className="text-indigo-600 mb-6">
                  <i className="fas fa-quote-left text-3xl opacity-20"></i>
                </div>
                <p className="text-slate-700 leading-relaxed italic mb-8">"{t.content}"</p>
                <div className="flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-tighter">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-indigo-600 rounded-[3rem] py-16 px-8 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <h2 className="text-3xl md:text-5xl font-serif mb-6 relative z-10">Join the Nayab-Asif community</h2>
            <p className="text-indigo-100 mb-10 max-w-xl mx-auto relative z-10">
              Subscribe to our newsletter for exclusive early access to new collections and member-only pricing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 relative z-10">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border border-white/20 px-8 py-4 rounded-full w-full sm:w-80 outline-none focus:bg-white/20 transition-all placeholder:text-white/50"
              />
              <button className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition-all transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
