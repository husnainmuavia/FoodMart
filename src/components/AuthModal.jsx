import React, { useState, useEffect } from 'react';

const AuthModal = ({ isOpen, onClose, onLoginSuccess, currentUser }) => {
    // Check if an account already exists in localStorage
    const savedUserRaw = localStorage.getItem('foodmart_user');
    const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;

    // Default to Login if account exists, otherwise Sign Up
    const [isSignUp, setIsSignUp] = useState(!savedUser);
    const [formData, setFormData] = useState({
        name: '',
        email: savedUser ? savedUser.email : '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        if (savedUser) {
            setIsSignUp(false);
            setFormData(prev => ({ ...prev, email: savedUser.email }));
        } else {
            setIsSignUp(true);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isSignUp) {
            if (!formData.name.trim()) {
                setError('Please enter your full name.');
                return;
            }
            if (!formData.email.trim() || !formData.email.includes('@')) {
                setError('Please enter a valid email address.');
                return;
            }
            if (formData.password.length < 4) {
                setError('Password must be at least 4 characters long.');
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                setError('Passwords do not match!');
                return;
            }

            const newUser = {
                name: formData.name,
                email: formData.email,
                joinedAt: new Date().toLocaleDateString()
            };

            // Save registered user details permanently
            localStorage.setItem('foodmart_user', JSON.stringify(newUser));
            setSuccessMsg('Account created successfully! Entering FoodMart...');

            setTimeout(() => {
                onLoginSuccess(newUser);
                onClose();
            }, 800);
        } else {
            // Login flow
            if (!formData.email.trim()) {
                setError('Please enter your email.');
                return;
            }
            if (!formData.password) {
                setError('Please enter your password.');
                return;
            }

            const existingUserRaw = localStorage.getItem('foodmart_user');
            let user = existingUserRaw ? JSON.parse(existingUserRaw) : null;

            if (!user || user.email !== formData.email) {
                user = {
                    name: formData.email.split('@')[0].toUpperCase() || 'Valued Customer',
                    email: formData.email,
                    joinedAt: new Date().toLocaleDateString()
                };
                localStorage.setItem('foodmart_user', JSON.stringify(user));
            }

            setSuccessMsg(`Welcome back, ${user.name}! Logging you in...`);
            setTimeout(() => {
                onLoginSuccess(user);
                onClose();
            }, 700);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
                
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-green-700 p-6 sm:p-7 text-white text-center relative">
                    {currentUser && (
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                            title="Close"
                        >
                            ✕
                        </button>
                    )}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-3 backdrop-blur-md shadow-inner">
                        <span className="text-4xl">🛒</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight">FoodMart Portal</h2>
                    <p className="text-emerald-100 text-xs mt-1">
                        {isSignUp ? 'Create your account to start shopping' : 'Please log in to your account to enter'}
                    </p>
                </div>

                {/* Form Body */}
                <div className="p-6 sm:p-8">
                    {/* Mode Toggle Tabs */}
                    <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => { setIsSignUp(false); setError(''); setSuccessMsg(''); }}
                            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                                !isSignUp
                                    ? 'bg-white text-emerald-700 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            🔑 Login
                        </button>
                        <button
                            type="button"
                            onClick={() => { setIsSignUp(true); setError(''); setSuccessMsg(''); }}
                            className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                                isSignUp
                                    ? 'bg-white text-emerald-700 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-800'
                            }`}
                        >
                            📝 Sign Up (New)
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl flex items-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    {successMsg && (
                        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2">
                            <span>✅</span> {successMsg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {isSignUp && (
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">👤</span>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Ali Khan"
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">✉️</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="you@example.com"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">🔒</span>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                />
                            </div>
                        </div>

                        {isSignUp && (
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">🔑</span>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-black rounded-xl shadow-lg shadow-emerald-500/25 transition-all transform active:scale-98 flex items-center justify-center gap-2"
                        >
                            <span>{isSignUp ? 'Create Account & Log In' : 'Sign In To FoodMart'}</span>
                            <span>➔</span>
                        </button>
                    </form>

                    <div className="mt-6 text-center border-t border-slate-100 pt-4">
                        <p className="text-xs text-slate-500 font-medium">
                            {isSignUp ? (
                                <>Already registered? <button onClick={() => setIsSignUp(false)} className="text-emerald-700 font-bold underline">Click here to Login</button></>
                            ) : (
                                <>Don't have an account? <button onClick={() => setIsSignUp(true)} className="text-emerald-700 font-bold underline">Create New Account</button></>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
