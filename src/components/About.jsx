import React from 'react';

const About = () => {
    return (
        <section id="about-section" className="py-20 bg-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-50 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-50 rounded-full blur-3xl -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                        Welcome To FoodMart
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                        Your Trusted Choice For <span className="text-emerald-600">Fresh & Healthy</span> Groceries
                    </h2>
                    <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                        At <span className="font-extrabold text-slate-900">FoodMart</span>, we believe that good food is the foundation of a happy, healthy life. Founded with a vision to eliminate middleman delays, we bring farm-fresh organic vegetables, crisp fruits, artisan bakery items, mouthwatering sweets, and high-grade meats straight to your kitchen table in record time!
                    </p>
                </div>

                {/* Features Grid */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Card 1 */}
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-emerald-600 hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="w-14 h-14 bg-emerald-100 group-hover:bg-white/20 text-emerald-600 group-hover:text-white rounded-2xl flex items-center justify-center text-3xl mb-6 transition-colors">
                            🌱
                        </div>
                        <h3 className="text-xl font-extrabold mb-2">100% Organic Produce</h3>
                        <p className="text-xs sm:text-sm text-slate-500 group-hover:text-emerald-100 font-medium leading-relaxed">
                            Hand-picked daily from certified eco-friendly local farms with zero harmful chemicals or preservatives.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-emerald-600 hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="w-14 h-14 bg-amber-100 group-hover:bg-white/20 text-amber-600 group-hover:text-white rounded-2xl flex items-center justify-center text-3xl mb-6 transition-colors">
                            ⚡
                        </div>
                        <h3 className="text-xl font-extrabold mb-2">15-Min Express Delivery</h3>
                        <p className="text-xs sm:text-sm text-slate-500 group-hover:text-emerald-100 font-medium leading-relaxed">
                            Our dark-store fulfillment hubs ensure your order is packed with care and delivered to your doorstep instantly.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-emerald-600 hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="w-14 h-14 bg-teal-100 group-hover:bg-white/20 text-teal-600 group-hover:text-white rounded-2xl flex items-center justify-center text-3xl mb-6 transition-colors">
                            🛡️
                        </div>
                        <h3 className="text-xl font-extrabold mb-2">Quality Guarantee</h3>
                        <p className="text-xs sm:text-sm text-slate-500 group-hover:text-emerald-100 font-medium leading-relaxed">
                            Not satisfied with an item? Return or replace it on the spot with our no-questions-asked refund policy.
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-emerald-600 hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="w-14 h-14 bg-purple-100 group-hover:bg-white/20 text-purple-600 group-hover:text-white rounded-2xl flex items-center justify-center text-3xl mb-6 transition-colors">
                            💰
                        </div>
                        <h3 className="text-xl font-extrabold mb-2">Best Price Promise</h3>
                        <p className="text-xs sm:text-sm text-slate-500 group-hover:text-emerald-100 font-medium leading-relaxed">
                            Enjoy direct-from-farm pricing with exclusive daily discount vouchers and member loyalty points.
                        </p>
                    </div>

                </div>

                {/* Banner Highlight */}
                <div className="mt-16 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
                    <div className="space-y-2 text-center lg:text-left">
                        <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
                            Our Commitment To Excellence
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black">
                            Freshness You Can Taste, Service You Can Trust!
                        </h3>
                        <p className="text-slate-300 text-sm max-w-xl">
                            Join over 50,000 satisfied households who order their daily food items from FoodMart every single week.
                        </p>
                    </div>
                    <div className="shrink-0 flex items-center gap-4">
                        <div className="text-center bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
                            <span className="block text-3xl font-black text-emerald-400">4.9 / 5</span>
                            <span className="text-[11px] text-slate-300 font-semibold">Customer Rating</span>
                        </div>
                        <div className="text-center bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
                            <span className="block text-3xl font-black text-amber-400">100k+</span>
                            <span className="text-[11px] text-slate-300 font-semibold">Orders Delivered</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
