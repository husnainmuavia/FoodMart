import React, { useState } from 'react';

const CartOrderModal = ({
    isOpen,
    onClose,
    cart,
    onUpdateQuantity,
    onRemoveFromCart,
    onClearCart,
    currentUser
}) => {
    const [orderForm, setOrderForm] = useState({
        name: currentUser ? currentUser.name : '',
        phone: '',
        email: currentUser ? currentUser.email : '',
        address: ''
    });

    const [orderSubmitted, setOrderSubmitted] = useState(false);
    const [confirmedOrderDetails, setConfirmedOrderDetails] = useState(null);
    const [formError, setFormError] = useState('');

    if (!isOpen) return null;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 20 ? 0 : 2.99;
    const grandTotal = subtotal + (cart.length > 0 ? deliveryFee : 0);

    const handleInputChange = (e) => {
        setOrderForm({ ...orderForm, [e.target.name]: e.target.value });
        setFormError('');
    };

    const handleSendOrder = (e) => {
        e.preventDefault();
        setFormError('');

        if (cart.length === 0) {
            setFormError('Your cart is empty! Add items before placing an order.');
            return;
        }

        if (!orderForm.name.trim()) {
            setFormError('Please enter your Full Name.');
            return;
        }
        if (!orderForm.phone.trim() || orderForm.phone.length < 8) {
            setFormError('Please enter a valid Phone Number.');
            return;
        }
        if (!orderForm.email.trim() || !orderForm.email.includes('@')) {
            setFormError('Please enter a valid Order Email address.');
            return;
        }
        if (!orderForm.address.trim()) {
            setFormError('Please enter your Delivery Address.');
            return;
        }

        // Generate Order Confirmation
        const orderId = 'FM-' + Math.floor(100000 + Math.random() * 900000);
        const orderData = {
            orderId,
            items: [...cart],
            totalAmount: grandTotal,
            subtotal,
            deliveryFee,
            customer: { ...orderForm },
            date: new Date().toLocaleString()
        };

        setConfirmedOrderDetails(orderData);
        setOrderSubmitted(true);
        onClearCart();
    };

    const handleResetAndClose = () => {
        setOrderSubmitted(false);
        setConfirmedOrderDetails(null);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md animate-fadeIn overflow-y-auto">
            <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 max-h-[92vh] flex flex-col">

                {/* Modal Header */}
                <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-emerald-500/30">
                            📦
                        </div>
                        <div>
                            <h2 className="text-xl font-black tracking-tight">Your Shopping Cart & Order</h2>
                            <p className="text-slate-400 text-xs">
                                {cart.length} item(s) selected for express delivery
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-2.5 rounded-full transition-colors font-bold"
                    >
                        ✕
                    </button>
                </div>

                {/* Order Confirmation Screen */}
                {orderSubmitted && confirmedOrderDetails ? (
                    <div className="p-6 sm:p-10 text-center space-y-6 overflow-y-auto">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner animate-bounce">
                            ✔️
                        </div>
                        <div>
                            <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase px-3 py-1 rounded-full">
                                Order Placed Successfully!
                            </span>
                            <h3 className="text-3xl font-black text-slate-900 mt-2">
                                Thank You For Your Order!
                            </h3>
                            <p className="text-slate-500 text-sm mt-1">
                                Your order <span className="font-extrabold text-emerald-700">{confirmedOrderDetails.orderId}</span> has been confirmed and is being packed.
                            </p>
                        </div>

                        {/* Summary Card */}
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left max-w-lg mx-auto space-y-3">
                            <h4 className="font-black text-slate-800 border-b border-slate-200 pb-2 text-sm uppercase tracking-wider flex justify-between">
                                <span>Order Summary</span>
                                <span className="text-emerald-600">⚡ Estimated Delivery: 15-25 Mins</span>
                            </h4>

                            <div className="space-y-2 text-xs">
                                <div className="flex justify-between text-slate-600">
                                    <span>Customer Name:</span>
                                    <span className="font-bold text-slate-900">{confirmedOrderDetails.customer.name}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Phone Number:</span>
                                    <span className="font-bold text-slate-900">{confirmedOrderDetails.customer.phone}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Order Email:</span>
                                    <span className="font-bold text-slate-900">{confirmedOrderDetails.customer.email}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Delivery Address:</span>
                                    <span className="font-bold text-slate-900">{confirmedOrderDetails.customer.address}</span>
                                </div>
                                <div className="flex justify-between text-slate-600 border-t border-slate-200 pt-2 text-sm font-black text-slate-900">
                                    <span>Total Amount Paid:</span>
                                    <span className="text-emerald-700">${confirmedOrderDetails.totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleResetAndClose}
                            className="py-3.5 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-lg transition-all"
                        >
                            Back To Home Page ➔
                        </button>
                    </div>
                ) : (
                    /* Cart Items & Checkout Form Side-by-Side */
                    <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto flex-1 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">

                        {/* Left Column: Cart Selected Items List */}
                        <div className="lg:col-span-7 p-5 sm:p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-black text-slate-900 uppercase tracking-wider">
                                    Items In Your Cart
                                </h3>
                                {cart.length > 0 && (
                                    <button
                                        onClick={onClearCart}
                                        className="text-xs font-bold text-red-500 hover:underline"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>

                            {cart.length === 0 ? (
                                <div className="py-12 text-center space-y-3 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                                    <span className="text-5xl block">🛒</span>
                                    <p className="text-slate-600 font-bold text-sm">Your cart is currently empty!</p>
                                    <p className="text-slate-400 text-xs">Browse our categories and add fresh produce to your cart.</p>
                                </div>
                            ) : (
                                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200/70 rounded-2xl gap-3"
                                        >
                                            {/* Item Thumbnail */}
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-cover rounded-xl shrink-0 border border-slate-200"
                                            />

                                            {/* Name & Unit Price */}
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                                                    {item.name}
                                                </h4>
                                                <p className="text-[11px] text-slate-400 font-medium">
                                                    Price: ${item.price.toFixed(2)} / {item.unit}
                                                </p>
                                                <span className="text-xs font-black text-emerald-700">
                                                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                                </span>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
                                                <button
                                                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                    className="w-7 h-7 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-800 font-black text-xs flex items-center justify-center"
                                                >
                                                    -
                                                </button>
                                                <span className="w-6 text-center text-xs font-black text-slate-900">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                    className="w-7 h-7 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg font-black text-xs flex items-center justify-center"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                onClick={() => onRemoveFromCart(item.id)}
                                                className="text-slate-400 hover:text-red-500 p-1 text-xs"
                                                title="Remove Item"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Calculation Summary */}
                            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                                <div className="flex justify-between text-slate-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Delivery Fee</span>
                                    <span className="font-bold text-emerald-600">
                                        {deliveryFee === 0 ? 'FREE (Orders > $20)' : `$${deliveryFee.toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                                    <span>Grand Total</span>
                                    <span className="text-emerald-700">${grandTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: User Order Form */}
                        <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-50/70 space-y-4">
                            <div>
                                <h3 className="text-base font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                    <span>📝</span> Order Delivery Form
                                </h3>
                                <p className="text-slate-500 text-xs mt-0.5">
                                    Enter your details below to send your order.
                                </p>
                            </div>

                            {formError && (
                                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl flex items-center gap-2">
                                    <span>⚠️</span> {formError}
                                </div>
                            )}

                            <form onSubmit={handleSendOrder} className="space-y-3">
                                {/* Name Input */}
                                <div>
                                    <label className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={orderForm.name}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Ali Khan"
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                {/* Phone Number Input */}
                                <div>
                                    <label className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={orderForm.phone}
                                        onChange={handleInputChange}
                                        placeholder="+92 300 1234567"
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                {/* Order Email Input */}
                                <div>
                                    <label className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                                        Order Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={orderForm.email}
                                        onChange={handleInputChange}
                                        placeholder="ali@example.com"
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                {/* Address Input */}
                                <div>
                                    <label className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-wider mb-1">
                                        Delivery Address
                                    </label>
                                    <textarea
                                        name="address"
                                        rows="3"
                                        value={orderForm.address}
                                        onChange={handleInputChange}
                                        placeholder="House #, Street name, Area, City"
                                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                    ></textarea>
                                </div>

                                {/* Send Order Button */}
                                <button
                                    type="submit"
                                    disabled={cart.length === 0}
                                    className={`w-full py-3.5 px-4 rounded-2xl font-black text-sm text-white shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                                        cart.length === 0
                                            ? 'bg-slate-300 cursor-not-allowed shadow-none'
                                            : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-600/30'
                                    }`}
                                >
                                    <span>🚀 Send Order Now</span>
                                    <span>(${grandTotal.toFixed(2)})</span>
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartOrderModal;
