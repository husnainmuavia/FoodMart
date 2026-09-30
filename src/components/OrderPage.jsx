import React, { useState } from 'react';

const OrderPage = ({
    cart,
    onUpdateQuantity,
    onRemoveFromCart,
    onClearCart,
    currentUser,
    onGoToCategory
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

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 20 || cart.length === 0 ? 0 : 2.99;
    const grandTotal = subtotal + deliveryFee;

    const handleInputChange = (e) => {
        setOrderForm({ ...orderForm, [e.target.name]: e.target.value });
        setFormError('');
    };

    const handleSendOrder = (e) => {
        e.preventDefault();
        setFormError('');

        if (cart.length === 0) {
            setFormError('Your cart is empty! Please select items from categories before placing an order.');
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

    return (
        <div className="py-12 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Page Title Header */}
                <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                        Order & Checkout Portal
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                        Your Cart & Order Confirmation
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Review selected items, enter delivery address, and click <span className="font-extrabold text-emerald-700">Send Order</span> to place your express delivery!
                    </p>
                </div>

                {orderSubmitted && confirmedOrderDetails ? (
                    /* Order Confirmation View */
                    <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-2xl max-w-2xl mx-auto text-center space-y-6">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner animate-bounce">
                            ✔️
                        </div>
                        <div>
                            <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase px-3 py-1 rounded-full">
                                Order Placed Successfully!
                            </span>
                            <h2 className="text-3xl font-black text-slate-900 mt-3">
                                Thank You For Your Order!
                            </h2>
                            <p className="text-slate-500 text-sm mt-1">
                                Order ID: <span className="font-extrabold text-emerald-700">{confirmedOrderDetails.orderId}</span>
                            </p>
                        </div>

                        {/* Customer & Delivery Summary Card */}
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left space-y-3">
                            <h3 className="font-black text-slate-900 border-b border-slate-200 pb-2 text-sm uppercase tracking-wider flex justify-between items-center">
                                <span>Order Details</span>
                                <span className="text-emerald-600 text-xs">⚡ Estimated: 15-25 Mins</span>
                            </h3>

                            <div className="space-y-2 text-xs sm:text-sm">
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
                                <div className="flex justify-between text-slate-600 border-t border-slate-200 pt-3 text-base font-black text-slate-900">
                                    <span>Total Amount Paid:</span>
                                    <span className="text-emerald-700">${confirmedOrderDetails.totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setOrderSubmitted(false);
                                setConfirmedOrderDetails(null);
                                onGoToCategory('all');
                            }}
                            className="py-4 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-xl transition-all"
                        >
                            Continue Shopping Fresh Produce ➔
                        </button>
                    </div>
                ) : (
                    /* Main Order Page Layout */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Column: Cart Selected Items */}
                        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                    <span>🛒</span> Items Selected ({cart.length})
                                </h2>
                                {cart.length > 0 && (
                                    <button
                                        onClick={onClearCart}
                                        className="text-xs font-bold text-red-500 hover:underline"
                                    >
                                        Clear Cart
                                    </button>
                                )}
                            </div>

                            {cart.length === 0 ? (
                                <div className="py-16 text-center space-y-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                                    <span className="text-6xl block">🛒</span>
                                    <h3 className="text-lg font-black text-slate-800">Your cart is empty!</h3>
                                    <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto">
                                        Please select products from Fruits, Vegetables, Bakery, Sweets, or Meat categories to order.
                                    </p>
                                    <button
                                        onClick={() => onGoToCategory('all')}
                                        className="py-3 px-6 bg-emerald-600 text-white font-black text-xs rounded-xl shadow-md"
                                    >
                                        Browse Categories Now
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/80 rounded-2xl gap-4 hover:border-emerald-300 transition-colors"
                                        >
                                            {/* Item Image */}
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded-2xl shrink-0 border border-slate-200"
                                            />

                                            {/* Item Details */}
                                            <div className="flex-1 min-w-0">
                                                <span className="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                                                    {item.category}
                                                </span>
                                                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 truncate mt-0.5">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-slate-400 font-medium">
                                                    ${item.price.toFixed(2)} / {item.unit}
                                                </p>
                                                <p className="text-xs font-black text-slate-900 mt-1">
                                                    Total: <span className="text-emerald-700">${(item.price * item.quantity).toFixed(2)}</span>
                                                </p>
                                            </div>

                                            {/* Quantity Increment / Decrement */}
                                            <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200">
                                                <button
                                                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-800 font-black text-sm flex items-center justify-center"
                                                >
                                                    -
                                                </button>
                                                <span className="w-6 text-center text-sm font-black text-slate-900">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-8 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg font-black text-sm flex items-center justify-center"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                onClick={() => onRemoveFromCart(item.id)}
                                                className="text-slate-400 hover:text-red-500 p-2 text-sm"
                                                title="Remove Item"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Summary Totals */}
                            <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
                                <div className="flex justify-between text-slate-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Delivery Fee</span>
                                    <span className="font-bold text-emerald-600">
                                        {deliveryFee === 0 ? 'FREE (Express 15-Min Delivery)' : `$${deliveryFee.toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-black text-slate-900 pt-3 border-t border-slate-200">
                                    <span>Grand Total Amount</span>
                                    <span className="text-emerald-700">${grandTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Order Delivery Form */}
                        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-5">
                            <div>
                                <h2 className="text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                    <span>📝</span> Send Order Form
                                </h2>
                                <p className="text-slate-500 text-xs mt-1">
                                    Fill in your details below and click <span className="font-bold text-slate-800">Send Order</span>.
                                </p>
                            </div>

                            {formError && (
                                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl flex items-center gap-2">
                                    <span>⚠️</span> {formError}
                                </div>
                            )}

                            <form onSubmit={handleSendOrder} className="space-y-4">
                                {/* Name Input */}
                                <div>
                                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={orderForm.name}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Ali Khan"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                    />
                                </div>

                                {/* Phone Number Input */}
                                <div>
                                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={orderForm.phone}
                                        onChange={handleInputChange}
                                        placeholder="+92 300 1234567"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                    />
                                </div>

                                {/* Order Email Input */}
                                <div>
                                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                        Order Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={orderForm.email}
                                        onChange={handleInputChange}
                                        placeholder="ali@example.com"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                    />
                                </div>

                                {/* Delivery Address Input */}
                                <div>
                                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                                        Delivery Address
                                    </label>
                                    <textarea
                                        name="address"
                                        rows="4"
                                        value={orderForm.address}
                                        onChange={handleInputChange}
                                        placeholder="House #, Street Name, Area, City"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                    ></textarea>
                                </div>

                                {/* Send Order Button */}
                                <button
                                    type="submit"
                                    disabled={cart.length === 0}
                                    className={`w-full py-4 px-6 rounded-2xl font-black text-sm text-white shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                                        cart.length === 0
                                            ? 'bg-slate-300 cursor-not-allowed shadow-none'
                                            : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-600/30'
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

export default OrderPage;
