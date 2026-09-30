import React from 'react';
import { categoriesList } from '../data/products';

const Hero = ({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, onShopNow }) => {
    return (
        <section id="home-hero" className="relative bg-gradient-to-b from-emerald-900 via-emerald-800 to-slate-900 text-white overflow-hidden py-16 md:py-24">
            {/* Background glowing ambient light */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Left Hero Content */}
                    <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

                        {/* Top Badge */}
                        <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md px-4 py-2 rounded-full text-emerald-300 text-xs font-bold uppercase tracking-wider shadow-lg">
                            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
                            <span>⚡ Express 15-Minute Grocery Delivery</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
                            Fresh Organic <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">Food & Groceries</span> Delivered To Your Door
                        </h1>

                        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-medium">
                            Choose from 100% farm-fresh vegetables, organic fruits, artisan bakery goods, delicious sweets, and premium meats. Guaranteed quality delivered fast!
                        </p>

                        {/* Search Bar Input */}
                        <div className="pt-2 max-w-xl mx-auto lg:mx-0">
                            <div className="relative bg-white/10 backdrop-blur-lg p-2 rounded-2xl border border-white/20 shadow-2xl flex items-center gap-2">
                                <span className="pl-3 text-xl text-emerald-300">🔍</span>
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search vegetables, fruits, bakery, sweets, meat..."
                                    className="w-full bg-transparent text-white placeholder-slate-300 text-sm sm:text-base focus:outline-none px-2 py-2 font-medium"
                                />
                                {searchTerm && (
                                    <button
                                        onClick={() => setSearchTerm('')}
                                        className="text-slate-400 hover:text-white px-2 font-bold text-xs"
                                    >
                                        ✕
                                    </button>
                                )}
                                <button
                                    onClick={onShopNow}
                                    className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-900 font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-md shrink-0 flex items-center gap-1"
                                >
                                    <span>Search</span>
                                </button>
                            </div>
                        </div>

                        {/* Quick Category Pills */}
                        <div className="pt-2">
                            <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-3">
                                Popular Categories:
                            </p>
                            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                                {categoriesList.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => {
                                            setSelectedCategory(cat.id);
                                            onShopNow();
                                        }}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                                            selectedCategory === cat.id
                                                ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-lg shadow-amber-400/20'
                                                : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                                        }`}
                                    >
                                        <span>{cat.icon}</span>
                                        <span>{cat.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Key Feature Stats Bar */}
                        <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-center lg:text-left">
                            <div>
                                <span className="block text-2xl sm:text-3xl font-black text-emerald-400">100%</span>
                                <span className="text-xs text-slate-300 font-medium">Organic & Fresh</span>
                            </div>
                            <div>
                                <span className="block text-2xl sm:text-3xl font-black text-amber-400">15 Min</span>
                                <span className="text-xs text-slate-300 font-medium">Superfast Delivery</span>
                            </div>
                            <div>
                                <span className="block text-2xl sm:text-3xl font-black text-teal-300">50k+</span>
                                <span className="text-xs text-slate-300 font-medium">Happy Customers</span>
                            </div>
                        </div>

                    </div>

                    {/* Right Hero Visual Feature Banner */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative mx-auto max-w-md lg:max-w-none">
                            {/* Decorative Frame */}
                            <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-400 rounded-3xl blur-lg opacity-40 animate-pulse-subtle"></div>
                            
                            <div className="relative bg-slate-900 rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80"
                                    alt="Fresh Food Supermarket Produce"
                                    className="w-full h-80 sm:h-96 object-cover transform hover:scale-105 transition-transform duration-700"
                                />

                                {/* Floating Promo Tag */}
                                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-white flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-amber-400 text-slate-950 rounded-xl flex items-center justify-center font-black text-xl">
                                            🏷️
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-amber-300">Fresh Deals Everyday</p>
                                            <p className="text-sm font-black">Up to 30% Off Seasonal Produce</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={onShopNow}
                                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-3 py-1.5 rounded-lg text-xs"
                                    >
                                        Explore ➔
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
