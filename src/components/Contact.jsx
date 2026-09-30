import React, { useState } from 'react';

const Contact = () => {
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!contactForm.name.trim()) {
            setErrorMsg('Please enter your Name.');
            return;
        }
        if (!contactForm.email.trim() || !contactForm.email.includes('@')) {
            setErrorMsg('Please enter a valid Email address.');
            return;
        }
        if (!contactForm.message.trim()) {
            setErrorMsg('Please write your Message before sending.');
            return;
        }

        setSubmitted(true);
        setTimeout(() => {
            setContactForm({ name: '', email: '', message: '' });
            setSubmitted(false);
        }, 4000);
    };

    return (
        <section id="contact-section" className="py-20 bg-slate-50 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Contact info & map details */}
                    <div className="lg:col-span-5 space-y-6">
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                            Get In Touch
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                            Have Questions Or Feedback? <span className="text-emerald-600">Contact FoodMart!</span>
                        </h2>
                        <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
                            Our support team is available around the clock to help you with order inquiries, product requests, or partnership details. Send us a message below!
                        </p>

                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-xl shrink-0">
                                    📍
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-slate-900 text-sm">Store Location</h4>
                                    <p className="text-xs text-slate-500">Main Commercial Boulevard, Block A, City Center</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center text-xl shrink-0">
                                    📞
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-slate-900 text-sm">Customer Helpline</h4>
                                    <p className="text-xs text-slate-500">+92 300 1234567 / +92 42 111-FOOD-MART</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center text-xl shrink-0">
                                    ✉️
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-slate-900 text-sm">Email Support</h4>
                                    <p className="text-xs text-slate-500">support@foodmart.com / info@foodmart.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Form */}
                    <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
                        <h3 className="text-2xl font-black text-slate-900 mb-2">
                            Send Us A Message
                        </h3>
                        <p className="text-xs text-slate-400 font-medium mb-6">
                            Fill out the form below and our team will get back to you within 2 hours.
                        </p>

                        {submitted && (
                            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-2xl font-bold text-sm flex items-center gap-3 animate-fadeIn">
                                <span className="text-2xl">🎉</span>
                                <div>
                                    <p className="font-black">Message Sent Successfully!</p>
                                    <p className="text-xs font-normal">Thank you for reaching out. We will contact you shortly.</p>
                                </div>
                            </div>
                        )}

                        {errorMsg && (
                            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl font-bold text-xs flex items-center gap-2">
                                <span>⚠️</span> {errorMsg}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                    placeholder="e.g. Husnain Muavia"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                    Your Message
                                </label>
                                <textarea
                                    rows="4"
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                    placeholder="Type your message, query, or feedback here..."
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm rounded-2xl shadow-lg shadow-emerald-600/30 transition-all transform active:scale-98 flex items-center justify-center gap-2"
                            >
                                <span>📩 Send Message</span>
                                <span>➔</span>
                            </button>
                        </form>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Contact;
