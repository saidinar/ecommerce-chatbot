"use client";

import { Product } from "@/types/chat";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: Readonly<ProductCardProps>) {
  const handleAddToCart = () => {
    alert(`Added "${product.name}" to cart! 🛒`);
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-200 hover:border-blue-300">
      <div className="flex flex-col sm:flex-row gap-4 p-4">
        {/* Image */}
        <div className="flex-shrink-0 w-full sm:w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-bold text-gray-900 text-sm md:text-base line-clamp-2">
                {product.name}
              </h4>
              <span className="text-xl">⭐ {product.rating}</span>
            </div>
            <p className="text-gray-500 text-xs md:text-sm line-clamp-1 mb-2">
              {product.description}
            </p>

            {/* Stock Badge */}
            <div className="mb-2">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  <span>✓</span> {product.stock} in stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                  ✗ Out of stock
                </span>
              )}
            </div>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="px-2 py-1 bg-gray-100 hover:bg-blue-100 text-gray-700 text-xs rounded-md font-medium transition-colors cursor-pointer"
                  >
                    {size}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
            <div>
              <span className="text-2xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={product.stock === 0}
            >
              🛒 Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
