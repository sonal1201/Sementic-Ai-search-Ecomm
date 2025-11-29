import Image from "next/image";
import { Suspense } from "react";
import SearchFilter from "./components/SearchFilter";
import ProductGrid from "./components/ProductGrid";

export default function Home() {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <main className="md:col-span-4">
            <h1 className="text-3xl font-bold mb-6 text-center">
              Search Product
            </h1>
            <aside className="md:col-span-1">
              <SearchFilter />
            </aside>

            <Suspense fallback={<div>Loading...</div>}>
              <ProductGrid />
            </Suspense>
          </main>
        </div>
      </div>
    </>
  );
}
