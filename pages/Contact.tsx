
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 animate-fadeIn">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Connect With Us</span>
              <h1 className="text-5xl font-serif mt-4 mb-6">Let's start a <br />conversation.</h1>
              <p className="text-slate-500 leading-relaxed text-lg max-w-md">
                Have a question about a product or interested in a collaboration? Our concierge team is here to assist you.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                  <i className="fas fa-envelope text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email Us</h4>
                  <p className="text-slate-500">concierge@luxe-store.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                  <i className="fas fa-phone text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Call Us</h4>
                  <p className="text-slate-500">+92 333 3120502</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Visit Studio</h4>
                  <p className="text-slate-500">123 Premium Ave, Modern City, MC 94103</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Follow Our Journey</h4>
              <div className="flex space-x-4">
                {['instagram', 'twitter', 'facebook', 'linkedin'].map(social => (
                  <a 
                    key={social}
                    href="#" 
                    className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-all transform hover:-translate-y-1"
                  >
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
            
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fadeIn py-20">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 text-3xl animate-bounce">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-500">Thank you for reaching out. Our team will respond within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-indigo-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-serif mb-8">Send a Message</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Subject</label>
                  <select 
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option>Product Inquiry</option>
                    <option>Shipping & Returns</option>
                    <option>Partnership Proposal</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-indigo-600 transition-all transform active:scale-[0.98] shadow-xl"
                >
                  <span>Send Message</span>
                  <i className="fas fa-paper-plane text-sm"></i>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
