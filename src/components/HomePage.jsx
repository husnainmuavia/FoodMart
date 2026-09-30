import React from 'react';
import Hero from './Hero';

const HomePage = ({
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    onGoToCategory
}) => {
    return (
        <div>
            {/* Hero Banner Section */}
            <Hero
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                onShopNow={() => onGoToCategory(selectedCategory || 'all')}
            />

            {/* Promotional Supermarket Highlight Banner */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                        <div className="space-y-4 max-w-xl text-center lg:text-left">
                            <span className="bg-amber-400 text-slate-950 font-black text-xs uppercase px-3 py-1 rounded-full">
                                Special Weekend Discount
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                                Get 20% OFF On Your First Grocery Order!
                            </h2>
                            <p className="text-slate-300 text-sm sm:text-base font-medium">
                                Use promo code <span className="font-bold text-amber-300 underline">FRESH20</span> at checkout. Fast, free delivery on orders over $20.
                            </p>
                            <div className="pt-2">
                                <button
                                    onClick={() => onGoToCategory('all')}
                                    className="py-4 px-8 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm rounded-2xl shadow-xl transition-all"
                                >
                                    Browse All Categories ➔
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                <span className="block text-4xl font-black text-emerald-400">15 Min</span>
                                <span className="text-xs text-slate-300 font-bold">Fastest Delivery</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                <span className="block text-4xl font-black text-amber-400">100%</span>
                                <span className="text-xs text-slate-300 font-bold">Fresh Guaranteed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
