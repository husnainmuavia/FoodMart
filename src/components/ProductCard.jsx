import React, { useState } from 'react';

const ProductCard = ({ product, onAddToCart, isInCart }) => {
    const [justAdded, setJustAdded] = useState(false);

    const handleAddClick = () => {
        onAddToCart(product);
        setJustAdded(true);
        setTimeout(() => {
            setJustAdded(false);
        }, 2000);
    };

    return (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 relative">
            
            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                {product.isOrganic ? (
                    <span className="bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                        🌿 Organic
                    </span>
                ) : (
                    <div></div>
                )}
                {product.originalPrice > product.price && (
                    <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md">
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                )}
            </div>

            {/* Product Image container */}
            <div className="relative h-48 sm:h-52 bg-slate-50 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    {/* Category & Rating */}
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-1">
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md uppercase tracking-wider text-[10px]">
                            {product.category}
                        </span>
                        <div className="flex items-center gap-1 text-amber-500 font-extrabold">
                            <span>★</span>
                            <span className="text-slate-700 text-[11px]">{product.rating}</span>
                            <span className="text-slate-400 font-normal text-[10px]">({product.reviews})</span>
                        </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-extrabold text-slate-850 group-hover:text-emerald-600 transition-colors line-clamp-1 mb-1">
                        {product.name}
                    </h3>
                    
                    {/* Unit */}
                    <p className="text-xs text-slate-400 font-medium mb-3">
                        Unit: {product.unit}
                    </p>
                </div>

                {/* Price & Action Button */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-black text-slate-900">
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice > product.price && (
                                <span className="text-xs text-slate-400 line-through">
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Add to Cart button with checkmark tick animation */}
                    <button
                        onClick={handleAddClick}
                        className={`py-2.5 px-4 rounded-xl text-xs font-black transition-all transform active:scale-95 flex items-center gap-1.5 shadow-md ${
                            justAdded || isInCart
                                ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                                : 'bg-slate-900 hover:bg-emerald-600 text-white shadow-slate-900/20'
                        }`}
                    >
                        {justAdded || isInCart ? (
                            <>
                                <span className="text-base">✔️</span>
                                <span>Added to Cart</span>
                            </>
                        ) : (
                            <>
                                <span>🛒</span>
                                <span>Add to Cart</span>
                            </>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ProductCard;
