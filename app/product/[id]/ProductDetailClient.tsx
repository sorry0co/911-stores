'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Product, ProductVariant, SIZES, SHOE_SIZES, formatNaira } from '@/lib/products';

interface ProductDetailClientProps {
  product: Product;
  pvPrice: number;
  fanPrice: number;
  showDiscount?: boolean;
  pvOriginal?: number;
}

export default function ProductDetailClient({ product, pvPrice, fanPrice, showDiscount, pvOriginal }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>('PV');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const sizes = product.category === 'Shoes' ? SHOE_SIZES : SIZES;
  const currentPrice = selectedVariant === 'PV' ? pvPrice : fanPrice;
  const currentOriginalPrice = selectedVariant === 'PV' && pvOriginal ? pvOriginal : undefined;
  const currentShowDiscount = selectedVariant === 'PV' && showDiscount;
  const needsSize = sizes.length > 0;

  const handleAddToCart = () => {
    if (needsSize && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product, product.variants ? selectedVariant : undefined, quantity, selectedSize || undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    if (sizeError) setSizeError(false);
  };

  return (
    <div className="space-y-6">
      {product.variants && (
        <fieldset className="space-y-4">
          <legend className="font-semibold">Select Version</legend>
          <div className="flex gap-4" role="radiogroup" aria-label="Version">
            {(['PV', 'Fan'] as ProductVariant[]).map((variant) => (
              <label
                key={variant}
                className={`flex-1 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  selectedVariant === variant
                    ? 'border-[#0a0a0a] bg-[#fafafa]'
                    : 'border-[#e5e5e5] hover:border-[#d4d4d4]'
                }`}
              >
                <input
                  type="radio"
                  name="variant"
                  value={variant}
                  checked={selectedVariant === variant}
                  onChange={() => setSelectedVariant(variant)}
                  className="sr-only"
                  aria-label={`${variant} version`}
                />
                <div className="text-center">
                  <div className="font-semibold text-sm mb-1">{variant === 'PV' ? 'Player Version' : 'Fan Version'}</div>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-lg font-bold">{formatNaira(variant === 'PV' ? pvPrice : fanPrice)}</span>
                    {variant === 'PV' && currentShowDiscount && currentOriginalPrice && (
                      <span className="price-original">{formatNaira(currentOriginalPrice)}</span>
                    )}
                  </div>
                  <div className="text-xs text-[#737373] mt-1">
                    {variant === 'PV' ? 'Match-ready specs · Premium fabric' : 'Stadium replica · Comfortable fit'}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {needsSize && (
        <fieldset className="space-y-4">
          <legend className="font-semibold">Select Size</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
            {sizes.map((size) => (
              <label
                key={size}
                className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 text-sm font-medium transition-all cursor-pointer ${
                  selectedSize === size
                    ? 'border-[#0a0a0a] bg-[#fafafa] text-[#0a0a0a]'
                    : 'border-[#e5e5e5] hover:border-[#d4d4d4] text-[#737373]'
                }`}
              >
                <input
                  type="radio"
                  name="size"
                  value={size}
                  checked={selectedSize === size}
                  onChange={() => handleSizeSelect(size)}
                  className="sr-only"
                  aria-label={`Size ${size}`}
                />
                {size}
              </label>
            ))}
          </div>
          {sizeError && (
            <div className="bg-[#fef2f2] border-2 border-[#dc2626] rounded-xl p-4 animate-shake flex items-center gap-3" role="alert">
              <div className="w-8 h-8 bg-[#dc2626] rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#dc2626]">Select Size to Continue</p>
                <p className="text-xs text-[#991b1b] mt-0.5">Please choose a size before adding to cart</p>
              </div>
            </div>
          )}
        </fieldset>
      )}

      <div className="flex items-center gap-4 mb-2">
        <label htmlFor="quantity" className="font-semibold">Quantity</label>
        <div className="flex items-center border border-[#e5e5e5] rounded-lg overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 hover:bg-[#f5f5f5] transition-colors"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            min="1"
            max="99"
            className="w-16 text-center border-none focus:outline-none focus:ring-0"
            aria-label="Quantity"
          />
          <button
            onClick={() => setQuantity(Math.min(99, quantity + 1))}
            className="px-4 py-2 hover:bg-[#f5f5f5] transition-colors"
            aria-label="Increase quantity"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-bold">{formatNaira(currentPrice * quantity)}</span>
        {currentShowDiscount && currentOriginalPrice && (
          <span className="price-original text-xl">{formatNaira(currentOriginalPrice * quantity)}</span>
        )}
      </div>

      <button
        onClick={handleAddToCart}
        className="btn btn-primary w-full py-4 text-base font-semibold"
        disabled={needsSize && !selectedSize}
      >
        {added ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Added to Cart
          </span>
        ) : (
          'Add to Cart'
        )}
      </button>

      <p className="text-xs text-[#a3a3a3] text-center">
        Pay via Moniepoint transfer · Confirm order on WhatsApp
      </p>
    </div>
  );
}