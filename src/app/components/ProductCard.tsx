"use client";

import React from "react";
import { Product } from "../types";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-lg transition-all cursor-pointer bg-white">
      <div className="relative w-full h-48 mb-3">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover rounded-lg"
        />
      </div>

      <div className="flex justify-between items-center mb-1">
        <h2 className="text-lg font-semibold text-black">{product.name}</h2>
        <span className="text-sm font-semibold bg-gray-100 px-2 py-1 rounded-lg">
          ⭐ {product.rating}
        </span>
      </div>

      <p className="text-sm text-gray-500 capitalize">{product.brand}</p>

      <p className="mt-2 text-sm line-clamp-2 text-gray-700">
        {product.description}
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="font-bold text-lg">${product.price}</span>

        {product.inStock ? (
          <span className="text-green-600 text-sm font-medium">In Stock</span>
        ) : (
          <span className="text-red-600 text-sm font-medium">Out of Stock</span>
        )}
      </div>
    </div>
  );
}
