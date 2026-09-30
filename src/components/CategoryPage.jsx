import React from 'react';
import ProductCard from './ProductCard';
import { products, categoriesList } from '../data/products';

const CategoryPage = ({
    selectedCategory,
    setSelectedCategory,
    onAddToCart,
    cart
}) => {
    // Current category info
    const currentCatObj = categoriesList.find(
        (c) => c.id.toLowerCase() === selectedCategory.toLowerCase()
    ) || categoriesList[0];

    // Filter products for THIS category only
    const filteredProducts = products.filter((product) => {
        if (selectedCategory === 'all') return true;
        return product.category.toLowerCase() === selectedCategory.toLowerCase();
    });

    return (
        <div className="py-12 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Category Header Banner */}
                <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl mb-10 relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 text-9xl opacity-10 pointer-events-none">
                        {currentCatObj.icon}
                    </div>

                    <div className="relative z-10 space-y-3 max-w-2xl">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-emerald-300 uppercase tracking-widest border border-white/10">
                            <span>{currentCatObj.icon}</span>
                            <span>Fresh Category Showcase</span>
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
                            {currentCatObj.name}
                        </h1>
                        <p className="text-slate-300 text-sm sm:text-base font-medium">
                            {currentCatObj.description}. Enjoy direct-from-farm produce with express 15-minute home delivery.
                        </p>
                    </div>
                </div>

                {/* Top Category Switcher Bar */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-10 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-wider pr-2">Categories:</span>
                        {categoriesList.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all border shrink-0 flex items-center gap-2 ${
                                    selectedCategory.toLowerCase() === cat.id.toLowerCase()
                                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/30'
                                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'
                                }`}
                            >
                                <span className="text-base">{cat.icon}</span>
                                <span>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                    <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
                        {filteredProducts.length} Items Available
                    </span>
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                    <div className="py-20 text-center space-y-4 bg-white rounded-3xl border border-dashed border-slate-300">
                        <span className="text-6xl block">🛒</span>
                        <h3 className="text-xl font-black text-slate-800">No products found in this category!</h3>
                        <p className="text-slate-500 text-sm max-w-md mx-auto">
                            Please select another category from the top bar or dropdown menu.
                        </p>
                        <button
                            onClick={() => setSelectedCategory('all')}
                            className="py-3 px-6 bg-emerald-600 text-white font-black text-xs rounded-xl shadow-md"
                        >
                            View All Categories
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                                isInCart={cart.some((item) => item.id === product.id)}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
};

export default CategoryPage;
