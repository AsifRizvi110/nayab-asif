
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-fadeIn">
      <div className="container mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Our Legacy</span>
          <h1 className="text-5xl md:text-7xl font-serif mt-4 mb-8 leading-tight">Crafting the future of <br /><span className="text-indigo-600 italic">premium living</span>.</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Founded in 2024, LuxeCommerce was born from a simple realization: the objects we surround ourselves with define our state of mind. We curate and create products that bridge the gap between functional necessity and artistic expression.
          </p>
        </div>

        {/* Narrative Image Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2000&auto=format&fit=crop" 
              alt="Our Workshop" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Uncompromising Craftsmanship</h2>
            <p className="text-slate-600 leading-relaxed">
              Every item in our collection undergoes a rigorous selection process. We partner with artisans who share our obsession with detail, from the stitching of our leather satchels to the acoustic tuning of our sonic equipment.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We don't just sell products; we offer a commitment to quality that lasts a lifetime. Our goal is to reduce the noise of consumerism by offering fewer, better things.
            </p>
            <div className="pt-4 flex items-center space-x-12">
              <div>
                <p className="text-3xl font-bold text-indigo-600">12k+</p>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-indigo-600">95%</p>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Sustainability</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-indigo-600">24/7</p>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-400 text-2xl">
                <i className="fas fa-leaf"></i>
              </div>
              <h3 className="text-xl font-bold">Sustainability First</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We prioritize eco-friendly materials and carbon-neutral logistics in every step of our supply chain.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-400 text-2xl">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-xl font-bold">Absolute Integrity</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transparency is our foundation. From pricing to production, we hold ourselves to the highest ethical standards.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-400 text-2xl">
                <i className="fas fa-gem"></i>
              </div>
              <h3 className="text-xl font-bold">Timeless Design</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We eschew fleeting trends in favor of enduring aesthetics that remain relevant for decades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
