
import React, { useState, useEffect } from 'react';
import { Product, OrderForm } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { generateProductInsight } from '../services/geminiService';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
    message: ''
  });
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadAiInsight();
  }, [product]);

  const loadAiInsight = async () => {
    setIsLoadingInsight(true);
    const insight = await generateProductInsight(product.name, product.fullDescription);
    setAiInsight(insight);
    setIsLoadingInsight(false);
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      alert("Please enter your name, phone number, and delivery address.");
      return;
    }

    const totalPrice = (product.price * form.quantity).toFixed(2);
    const message = `Hello Nayab-Asif! I'd like to place an order:
    
🛒 *Product:* ${product.name}
📦 *Quantity:* ${form.quantity}
💰 *Price:* $${product.price.toFixed(2)} each
💵 *Total:* $${totalPrice}

👤 *Customer Name:* ${form.name}
📞 *Phone:* ${form.phone}
🏠 *Address:* ${form.address}
💬 *Message:* ${form.message || 'No additional message'}

Please confirm my order. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-32 pb-24 animate-fadeIn">
      <div className="container mx-auto px-4 md:px-8">
        <button 
          onClick={onBack}
          className="group flex items-center text-slate-500 hover:text-indigo-600 transition-colors mb-10"
        >
          <i className="fas fa-arrow-left mr-2 transform group-hover:-translate-x-1 transition-transform"></i>
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Images */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl overflow-hidden bg-white shadow-sm aspect-square">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* AI Insights Card */}
            <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <i className="fas fa-wand-magic-sparkles text-indigo-200 text-3xl"></i>
              </div>
              <h4 className="text-indigo-900 font-bold flex items-center mb-3">
                AI Product Insight
              </h4>
              {isLoadingInsight ? (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                </div>
              ) : (
                <p className="text-indigo-800 leading-relaxed italic">
                  "{aiInsight}"
                </p>
              )}
            </div>
          </div>

          {/* Info & Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-8">
              <div>
                <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">
                  {product.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-serif mt-2 mb-4 leading-tight">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-3xl font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="h-4 w-[1px] bg-slate-200"></div>
                  <div className="flex text-yellow-400">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star-half-alt"></i>
                  </div>
                  <span className="text-xs text-slate-400">(4.8/5 Rating)</span>
                </div>
                <p className="text-slate-600 leading-relaxed border-b border-slate-100 pb-8">
                  {product.fullDescription}
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold mb-6 flex items-center">
                  <i className="fas fa-paper-plane mr-3 text-indigo-600"></i>
                  Order Details
                </h3>
                
                <form onSubmit={handleOrder} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase">Quantity</label>
                      <div className="flex items-center border border-slate-200 rounded-xl px-2">
                        <button 
                          type="button"
                          onClick={() => setForm({...form, quantity: Math.max(1, form.quantity - 1)})}
                          className="p-3 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                          <i className="fas fa-minus"></i>
                        </button>
                        <input 
                          type="number"
                          readOnly
                          value={form.quantity}
                          className="w-full text-center font-bold bg-transparent outline-none"
                        />
                        <button 
                          type="button"
                          onClick={() => setForm({...form, quantity: form.quantity + 1})}
                          className="p-3 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5 flex flex-col justify-end">
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-400 uppercase">Subtotal</p>
                        <p className="text-2xl font-bold text-indigo-600">${(product.price * form.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="Enter your name"
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                      value={form.name}
                      onChange={(e) => setForm({...form, name: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                    <input 
                      required
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Delivery Address</label>
                    <input 
                      required
                      type="text"
                      placeholder="123 Street Name, City"
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                      value={form.address}
                      onChange={(e) => setForm({...form, address: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Message / Special Instructions</label>
                    <textarea 
                      rows={3}
                      placeholder="Any specific requests?"
                      className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none"
                      value={form.message}
                      onChange={(e) => setForm({...form, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-3 hover:bg-[#128C7E] transition-all transform active:scale-95 shadow-lg shadow-green-200"
                  >
                    <i className="fab fa-whatsapp text-2xl"></i>
                    <span>Order via WhatsApp</span>
                  </button>
                  <p className="text-[10px] text-center text-slate-400 mt-4 leading-tight uppercase tracking-wider">
                    Direct checkout via encrypted chat. Fast & secure.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
