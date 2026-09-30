import React, { useState } from 'react';
import { categoriesList } from '../data/products';

const Navbar = ({
    currentPage,
    setCurrentPage,
    selectedCategory,
    setSelectedCategory,
    cartItemsCount,
    cartTotal,
    currentUser,
    onOpenAuth,
    onLogout
}) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

    const handleCategoryClick = (catId) => {
        setSelectedCategory(catId);
        setCurrentPage('category');
        setIsCategoryDropdownOpen(false);
        setIsMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePageClick = (pageId) => {
        setCurrentPage(pageId);
        setIsMobileMenuOpen(false);
        setIsCategoryDropdownOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-md border-b border-emerald-100 transition-all">
            {/* Top Bar Banner */}
            <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white text-xs py-1.5 px-4 text-center font-medium flex justify-between items-center max-w-7xl mx-auto">
                <div className="hidden sm:flex items-center gap-4">
                    <span>📞 24/7 Helpline: +92 300 1234567</span>
                    <span>📍 Express 15-Min Delivery in City</span>
                </div>
                <div className="mx-auto sm:mx-0 font-bold tracking-wide flex items-center gap-2">
                    <span className="bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border border-emerald-400/30">Limited Deal</span>
                    <span>🎉 20% OFF on First Order with code FRESH20</span>
                </div>
                {currentUser ? (
                    <div className="hidden md:flex items-center gap-3">
                        <span className="text-emerald-200 font-semibold">Logged in as {currentUser.name}</span>
                        <button
                            onClick={onLogout}
                            className="bg-white/10 hover:bg-white/20 text-white px-2.5 py-0.5 rounded text-[11px] transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={onOpenAuth}
                        className="hidden md:flex items-center gap-1 text-emerald-200 hover:text-white font-bold underline text-[11px]"
                    >
                        🔑 Sign In / Register
                    </button>
                )}
            </div>

            {/* Main Navbar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Left: Brand Logo */}
                    <div className="flex items-center">
                        <button
                            onClick={() => handlePageClick('home')}
                            className="flex items-center gap-3 group text-left focus:outline-none"
                        >
                            <div className="w-11 h-11 bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform duration-300">
                                <span className="text-2xl transform -rotate-6 group-hover:rotate-0 transition-transform">🛒</span>
                            </div>
                            <div>
                                <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors">
                                    FOOD<span className="text-emerald-600">MART</span>
                                </span>
                                <span className="block text-[10px] font-bold text-emerald-600 tracking-widest uppercase">
                                    Fresh & Organic Store
                                </span>
                            </div>
                        </button>
                    </div>

                    {/* Middle: Desktop Navigation Links */}
                    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                        {/* Home Page Link */}
                        <button
                            onClick={() => handlePageClick('home')}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                currentPage === 'home'
                                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                            }`}
                        >
                            🏡 Home Page
                        </button>

                        {/* About Page Link */}
                        <button
                            onClick={() => handlePageClick('about')}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                currentPage === 'about'
                                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                            }`}
                        >
                            📖 About Us
                        </button>

                        {/* Categories Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsCategoryDropdownOpen(true)}
                            onMouseLeave={() => setIsCategoryDropdownOpen(false)}
                        >
                            <button
                                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                    currentPage === 'category'
                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                        : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                                }`}
                            >
                                <span>🥦 Categories</span>
                                <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Dropdown Menu */}
                            {isCategoryDropdownOpen && (
                                <div className="absolute top-full left-0 w-64 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50 animate-fadeIn">
                                    <div className="px-4 pb-2 border-b border-slate-100">
                                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                                            Select Category Page
                                        </p>
                                    </div>
                                    <div className="mt-1 space-y-1 px-2">
                                        {categoriesList.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => handleCategoryClick(cat.id)}
                                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                                                    currentPage === 'category' && selectedCategory === cat.id
                                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                                        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <span className="text-lg">{cat.icon}</span>
                                                    <span>{cat.name}</span>
                                                </div>
                                                <span className="text-[10px] opacity-75">➔</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Order / Cart Page Link */}
                        <button
                            onClick={() => handlePageClick('order')}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                currentPage === 'order'
                                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                            }`}
                        >
                            <span>📦 Order & Cart</span>
                            {cartItemsCount > 0 && (
                                <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                                    currentPage === 'order' ? 'bg-amber-400 text-slate-950' : 'bg-amber-500 text-white'
                                }`}>
                                    {cartItemsCount}
                                </span>
                            )}
                        </button>

                        {/* Contact Page Link */}
                        <button
                            onClick={() => handlePageClick('contact')}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                currentPage === 'contact'
                                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                            }`}
                        >
                            📞 Contact Us
                        </button>
                    </nav>

                    {/* Right: User Action & Cart Summary */}
                    <div className="hidden lg:flex items-center gap-3">
                        {/* Cart Trigger */}
                        <button
                            onClick={() => handlePageClick('order')}
                            className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-2.5 rounded-2xl font-extrabold text-sm shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all transform hover:-translate-y-0.5 active:scale-95"
                        >
                            <div className="relative">
                                <span className="text-xl">🛒</span>
                                {cartItemsCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-900 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                                        {cartItemsCount}
                                    </span>
                                )}
                            </div>
                            <div className="text-left leading-tight">
                                <span className="block text-[10px] font-medium text-emerald-100">Order Cart</span>
                                <span className="text-sm font-black">${cartTotal.toFixed(2)}</span>
                            </div>
                        </button>

                        {/* Account Profile Button */}
                        {currentUser ? (
                            <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                                <div className="w-8 h-8 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-black text-sm">
                                    {currentUser.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="text-left pr-2">
                                    <span className="block text-xs font-bold text-slate-800 max-w-[90px] truncate">
                                        {currentUser.name}
                                    </span>
                                    <button
                                        onClick={onLogout}
                                        className="text-[10px] font-bold text-red-500 hover:underline"
                                    >
                                        Log out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={onOpenAuth}
                                className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                            >
                                <span>🔑 Login</span>
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <button
                            onClick={() => handlePageClick('order')}
                            className="relative bg-emerald-100 text-emerald-800 p-2.5 rounded-xl text-lg font-bold"
                        >
                            🛒
                            {cartItemsCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartItemsCount}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="bg-slate-100 text-slate-800 p-2.5 rounded-xl font-bold hover:bg-slate-200 focus:outline-none"
                        >
                            {isMobileMenuOpen ? '✕' : '☰'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-slate-100 p-4 space-y-3 shadow-2xl animate-fadeIn">
                    <button
                        onClick={() => handlePageClick('home')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-2 ${
                            currentPage === 'home' ? 'bg-emerald-600 text-white' : 'text-slate-800 hover:bg-emerald-50'
                        }`}
                    >
                        <span>🏡</span> Home Page
                    </button>

                    <button
                        onClick={() => handlePageClick('about')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-2 ${
                            currentPage === 'about' ? 'bg-emerald-600 text-white' : 'text-slate-800 hover:bg-emerald-50'
                        }`}
                    >
                        <span>📖</span> About Us Page
                    </button>

                    {/* Mobile Categories Accordion */}
                    <div className="border border-slate-100 rounded-2xl p-3 bg-slate-50">
                        <p className="text-xs font-black text-slate-500 mb-2 uppercase tracking-wider px-2">
                            Select Category Page
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            {categoriesList.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategoryClick(cat.id)}
                                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border text-left ${
                                        currentPage === 'category' && selectedCategory === cat.id
                                            ? 'bg-emerald-600 text-white border-emerald-600'
                                            : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300'
                                    }`}
                                >
                                    <span>{cat.icon}</span>
                                    <span className="truncate">{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => handlePageClick('order')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center justify-between ${
                            currentPage === 'order' ? 'bg-emerald-700 text-white' : 'bg-emerald-600 text-white'
                        }`}
                    >
                        <div className="flex items-center gap-2">
                            <span>📦</span> Order & Cart Page
                        </div>
                        <span className="bg-amber-400 text-slate-900 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {cartItemsCount} Items (${cartTotal.toFixed(2)})
                        </span>
                    </button>

                    <button
                        onClick={() => handlePageClick('contact')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-2 ${
                            currentPage === 'contact' ? 'bg-emerald-600 text-white' : 'text-slate-800 hover:bg-emerald-50'
                        }`}
                    >
                        <span>📞</span> Contact Us Page
                    </button>

                    {currentUser ? (
                        <div className="pt-2 border-t border-slate-200 flex items-center justify-between px-2">
                            <span className="text-xs font-bold text-slate-700">Logged in as {currentUser.name}</span>
                            <button
                                onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                                className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }}
                            className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm text-center"
                        >
                            🔑 Sign In / Register Account
                        </button>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
