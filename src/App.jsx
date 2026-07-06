import React from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import { products } from './data/products';

function App() {
  // Group products by category
  const categories = {
    "Vegetables": products.filter(p => p.category === "Vegetables"),
    "Fruits": products.filter(p => p.category === "Fruits"),
    "Meat": products.filter(p => p.category === "Meat"),
    "Bakery & Eggs": products.filter(p => p.category === "Bakery & Eggs"),
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <Hero />

      <main className="flex-grow z-0">
        <About />

        <div id="shop" className="scroll-mt-20 max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Explore our wide range of fresh products.
            </p>
          </div>

          {/* Render each category section */}
          {Object.entries(categories).map(([categoryName, items]) => (
            <div key={categoryName} className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2 border-green-200">
                {categoryName}
              </h3>
              <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
