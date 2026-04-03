import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import { Product } from './types';
import { INITIAL_PRODUCTS } from './constants';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'products' | 'detail' | 'about' | 'contact' | 'admin'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleUpdateProduct = (updatedProduct: Product) => {
  setProducts(prev =>
    prev.map(p =>
      p.id === updatedProduct.id ? updatedProduct : p
    )
  );
};

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProduct]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm("Are you sure you want to remove this product?")) {
      setProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            products={products}
            onProductClick={handleProductClick} 
            onExploreClick={() => setCurrentPage('products')} 
          />
        );
      case 'products':
        return <ProductList products={products} onProductClick={handleProductClick} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin':
  return (
    <AdminDashboard 
      products={products} 
      isLoggedIn={isAdminLoggedIn}
      onLogin={() => setIsAdminLoggedIn(true)}
      onLogout={() => { setIsAdminLoggedIn(false); setCurrentPage('home'); }}
      onAddProduct={handleAddProduct}
      onDeleteProduct={handleDeleteProduct}
      onUpdateProduct={handleUpdateProduct}
    />
  );
      case 'detail':
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onBack={() => setCurrentPage('products')} 
          />
        ) : (
          <Home 
            products={products}
            onProductClick={handleProductClick} 
            onExploreClick={() => setCurrentPage('products')} 
          />
        );
      default:
        return <Home products={products} onProductClick={handleProductClick} onExploreClick={() => setCurrentPage('products')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar onNavigate={(page) => setCurrentPage(page)} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={(page) => setCurrentPage(page)} />
      
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4">
        {isAdminLoggedIn && (
           <button 
             onClick={() => setCurrentPage('admin')}
             className="bg-slate-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-black transition-all transform hover:scale-110"
             title="Admin Dashboard"
           >
             <i className="fas fa-chart-line text-xl"></i>
           </button>
        )}
        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-indigo-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-indigo-700 transition-all transform hover:rotate-12"
          title="Contact us"
        >
          <i className="fas fa-comment-dots text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default App;
