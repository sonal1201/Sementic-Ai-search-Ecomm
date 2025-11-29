"use client";

import React, { useEffect, useState } from "react";
import { Product } from "../types";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const [product, setProduct] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  console.log(searchParams.get("q"));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const query = searchParams.get("q");
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query,
          }),
        });

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch error");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center text-3xl font-bold text-gray-500">
        Loading...
      </div>
    );
  }

  if (!loading && product.length === 0) {
    return (
      <h1 className="flex items-center justify-center text-3xl font-bold text-gray-500">
        No Product Found! Try different Search
      </h1>
    );
  }
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {product.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
