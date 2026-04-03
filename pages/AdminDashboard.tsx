
import React, { useState } from 'react';
import { Product, Sale, Purchase } from '../types';
import { MOCK_SALES, MOCK_PURCHASES } from '../constants';


interface AdminDashboardProps {
  products: Product[];
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateProduct: (product: Product) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, 
  isLoggedIn, 
  onLogin, 
  onLogout,
  onAddProduct,
  onDeleteProduct
}) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'inventory' | 'add'>('overview');
  
  // New product form state
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: 'Electronics',
    description: '',
    fullDescription: '',
    image: '',
    stock: 10,
    featured: false
  });

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      onLogin();
    } else {
      alert('Invalid credentials');
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      ...newProduct as Product,
      id: Date.now().toString(),
    };
    onAddProduct(product);
    alert('Product added successfully!');
    setNewProduct({
      name: '',
      price: 0,
      category: 'Electronics',
      description: '',
      fullDescription: '',
      image: '',
      stock: 10,
      featured: false
    });
    setActiveTab('inventory');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-slate-50">
        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-md w-full animate-fadeIn">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif mb-2">Admin Access</h1>
            <p className="text-slate-400">Please enter your credentials to continue</p>
          </div>
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Username</label>
              <input 
                type="text" 
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                placeholder="admin"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
              <input 
                type="password" 
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold shadow-xl hover:bg-indigo-700 transition-all transform active:scale-[0.98]"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalRevenue = MOCK_SALES.reduce((sum, s) => sum + s.amount, 0);
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);

  // Mini Chart Component (SVG based)
  const SalesChart = () => {
    const data = [40, 65, 45, 80, 55, 90, 70]; // Mock weekly data
    const max = Math.max(...data);
    return (
      <div className="flex items-end space-x-2 h-32 pt-4">
        {data.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-indigo-500 rounded-t-lg transition-all duration-1000"
              style={{ height: `${(val / max) * 100}%`, opacity: 0.5 + (val/max)*0.5 }}
            ></div>
            <span className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tighter">Day {i+1}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="pt-32 pb-24 animate-fadeIn bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest">Management Console</span>
            <h1 className="text-4xl font-serif mt-2">Store Dashboard</h1>
          </div>
          <button 
            onClick={onLogout}
            className="text-slate-400 hover:text-red-500 transition-colors font-medium flex items-center"
          >
            <i className="fas fa-sign-out-alt mr-2"></i>
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mb-10 border-b border-slate-200">
          {[
            { id: 'overview', label: 'Overview', icon: 'fa-chart-pie' },
            { id: 'inventory', label: 'Inventory', icon: 'fa-boxes' },
            { id: 'add', label: 'Add Product', icon: 'fa-plus-circle' }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative flex items-center space-x-2 ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <i className={`fas ${tab.icon} text-xs`}></i>
              <span>{tab.label}</span>
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-full"></div>}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="fas fa-dollar-sign text-xl"></i>
                </div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total Sales</h4>
                <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
                <div className="mt-4 text-xs text-green-500 flex items-center">
                  <i className="fas fa-arrow-up mr-1"></i> 12.5% vs last month
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="fas fa-box text-xl"></i>
                </div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Stock Items</h4>
                <p className="text-3xl font-bold">{totalStock}</p>
                <div className="mt-4 text-xs text-indigo-500 flex items-center">
                  {new Set(products.map(p => p.category)).size} Categories active
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                  <i className="fas fa-truck text-xl"></i>
                </div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Pending Purchases</h4>
                <p className="text-3xl font-bold">{MOCK_PURCHASES.filter(p => p.status === 'Pending').length}</p>
                <div className="mt-4 text-xs text-amber-500 flex items-center">
                  Require follow-up
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Sales Chart Section */}
              <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8">
                <h3 className="font-bold text-lg mb-6 flex items-center">
                  <i className="fas fa-chart-line mr-3 text-indigo-600"></i>
                  Weekly Performance
                </h3>
                <SalesChart />
              </div>

              {/* Top Products Section */}
              <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8">
                <h3 className="font-bold text-lg mb-6 flex items-center">
                  <i className="fas fa-trophy mr-3 text-yellow-500"></i>
                  Best Sellers
                </h3>
                <div className="space-y-4">
                  {products.slice(0, 3).map((p, idx) => (
                    <div key={p.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <span className="text-slate-300 font-bold italic w-4">#{idx+1}</span>
                        <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-sm">{p.name}</p>
                          <p className="text-xs text-slate-400">{p.category}</p>
                        </div>
                      </div>
                      <p className="font-bold text-indigo-600 text-sm">${p.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Sales Table */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                <h3 className="font-bold text-lg">Recent Orders</h3>
                <button className="text-indigo-600 text-sm font-bold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] text-slate-400 uppercase tracking-[0.2em] bg-slate-50/50">
                      <th className="px-8 py-4">ID</th>
                      <th className="px-8 py-4">Customer</th>
                      <th className="px-8 py-4">Product</th>
                      <th className="px-8 py-4">Amount</th>
                      <th className="px-8 py-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {MOCK_SALES.map(sale => (
                      <tr key={sale.id} className="text-sm hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-5 font-mono text-xs text-slate-400">{sale.id}</td>
                        <td className="px-8 py-5 font-bold">{sale.customerName}</td>
                        <td className="px-8 py-5 text-slate-600">{sale.productName}</td>
                        <td className="px-8 py-5 font-bold text-indigo-600">${sale.amount.toFixed(2)}</td>
                        <td className="px-8 py-5 text-slate-400">{sale.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
             <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                <h3 className="font-bold text-lg">Current Inventory ({products.length})</h3>
                <div className="flex space-x-2">
                   <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><i className="fas fa-filter"></i></button>
                   <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><i className="fas fa-download"></i></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] text-slate-400 uppercase tracking-[0.2em] bg-slate-50/50">
                      <th className="px-8 py-4">Product</th>
                      <th className="px-8 py-4">Category</th>
                      <th className="px-8 py-4">Price</th>
                      <th className="px-8 py-4">Stock</th>
                      <th className="px-8 py-4">Status</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {products.map(p => (
                      <tr key={p.id} className="text-sm hover:bg-slate-50/50 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center space-x-4">
                             <img src={p.image} className="w-10 h-10 rounded-lg object-cover shadow-sm" />
                             <span className="font-bold">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-5"><span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase">{p.category}</span></td>
                        <td className="px-8 py-5 font-bold text-indigo-600">${p.price.toFixed(2)}</td>
                        <td className="px-8 py-5 text-slate-600 font-medium">{p.stock || 0} units</td>
                        <td className="px-8 py-5">
                          {(p.stock || 0) < 10 ? (
                            <span className="text-amber-500 font-bold text-xs flex items-center">
                              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2 animate-pulse"></div>
                              Low Stock
                            </span>
                          ) : (
                            <span className="text-green-500 font-bold text-xs flex items-center">
                               <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                               Healthy
                            </span>
                          )}
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button 
  className="p-2 text-slate-400 hover:text-indigo-600" 
  title="Edit Product"
  onClick={() => handleEditProduct(p)}
>
  <i className="fas fa-edit"></i>
</button>
                            <button 
                              onClick={() => onDeleteProduct(p.id)}
                              className="p-2 text-slate-400 hover:text-red-600" 
                              title="Delete Product"
                            >
                              <i className="fas fa-trash-alt"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="max-w-3xl mx-auto bg-white p-10 md:p-14 rounded-[2.5rem] shadow-xl border border-slate-100 animate-fadeIn">
            <h2 className="text-2xl font-serif mb-8">Add New Item</h2>
            <form onSubmit={handleAddSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Product Name</label>
                    <input 
                      required
                      type="text" 
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                      placeholder="e.g. Modern Silk Scarf"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Price ($)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={newProduct.price || ''}
                      onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all appearance-none"
                    >
                      <option>Electronics</option>
                      <option>Accessories</option>
                      <option>Home</option>
                      <option>Bags</option>
                      <option>Grooming</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stock Level</label>
                    <input 
                      required
                      type="number" 
                      value={newProduct.stock || ''}
                      onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Image URL</label>
                  <input 
                    required
                    type="text" 
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    placeholder="https://images.unsplash.com/..."
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Short Description</label>
                  <input 
                    required
                    type="text" 
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    placeholder="Brief catchy summary..."
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Narrative</label>
                  <textarea 
                    required
                    rows={4}
                    value={newProduct.fullDescription}
                    onChange={(e) => setNewProduct({...newProduct, fullDescription: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none"
                    placeholder="Detailed storytelling about the product..."
                  ></textarea>
               </div>

               <div className="flex items-center space-x-3 py-2">
                  <input 
                    type="checkbox" 
                    id="featured"
                    checked={newProduct.featured}
                    onChange={(e) => setNewProduct({...newProduct, featured: e.target.checked})}
                    className="w-5 h-5 rounded border-slate-200 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="featured" className="text-sm font-medium text-slate-600">Feature this product on homepage</label>
               </div>

               <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-indigo-600 transition-all transform active:scale-[0.98] shadow-xl mt-4"
                >
                  <i className="fas fa-plus-circle"></i>
                  <span>Publish Product</span>
                </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
