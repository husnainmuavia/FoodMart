import React from 'react';
import { categoriesList } from '../data/products';

const Footer = ({ setSelectedCategory, setActiveTab }) => {
    const handleCategoryClick = (catId) => {
        setSelectedCategory(catId);
        setActiveTab('shop');
        const elem = document.getElementById('shop-section');
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">

                    {/* Brand Info Column */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-xl text-slate-950 font-black">
                                🛒
                            </div>
                            <span className="text-2xl font-black tracking-tight">
                                FOOD<span className="text-emerald-500">MART</span>
                            </span>
                        </div>
                        <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-sm">
                            Your number one online destination for 100% fresh, organic groceries, farm vegetables, seasonal fruits, bakery items, sweets, and fresh meat delivered directly to your doorstep.
                        </p>
                        <div className="pt-2 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-sm cursor-pointer transition-colors">🌐</span>
                            <span className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-sm cursor-pointer transition-colors">📘</span>
                            <span className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-sm cursor-pointer transition-colors">📸</span>
                            <span className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-sm cursor-pointer transition-colors">🐦</span>
                        </div>
                    </div>

                    {/* Quick Categories Links */}
                    <div>
                        <h4 className="text-sm font-black text-emerald-400 uppercase tracking-wider mb-4">
                            Categories
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-400 font-bold">
                            {categoriesList.map((cat) => (
                                <li key={cat.id}>
                                    <button
                                        onClick={() => handleCategoryClick(cat.id)}
                                        className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                                    >
                                        <span>{cat.icon}</span>
                                        <span>{cat.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Navigation */}
                    <div>
                        <h4 className="text-sm font-black text-emerald-400 uppercase tracking-wider mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5 text-xs text-slate-400 font-bold">
                            <li><a href="#home-hero" className="hover:text-emerald-400 transition-colors">🏡 Home</a></li>
                            <li><a href="#about-section" className="hover:text-emerald-400 transition-colors">📖 About Us</a></li>
                            <li><a href="#shop-section" className="hover:text-emerald-400 transition-colors">🛒 Browse Store</a></li>
                            <li><a href="#contact-section" className="hover:text-emerald-400 transition-colors">📞 Support & Contact</a></li>
                        </ul>
                    </div>

                    {/* Customer Support & App Info */}
                    <div>
                        <h4 className="text-sm font-black text-emerald-400 uppercase tracking-wider mb-4">
                            Contact & Hours
                        </h4>
                        <div className="space-y-2 text-xs text-slate-400 font-medium">
                            <p>📞 Helpline: +92 300 1234567</p>
                            <p>✉️ Email: support@foodmart.com</p>
                            <p>🕒 Open: Mon - Sun (8am - 11pm)</p>
                            <div className="pt-2">
                                <span className="inline-block bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-lg text-[10px] font-black uppercase">
                                    ⚡ 15-Min Guaranteed Delivery
                                </span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Copyright */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium gap-4">
                    <p>© {new Date().getFullYear()} FoodMart Supermarket Inc. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <span className="hover:underline cursor-pointer">Privacy Policy</span>
                        <span>•</span>
                        <span className="hover:underline cursor-pointer">Terms of Service</span>
                        <span>•</span>
                        <span className="hover:underline cursor-pointer">Refund Policy</span>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
