"use client";

import { useState } from "react";
import { Product } from "@/types/products";
import ProductCard from "./ProductCard";
import ScheduleDemoCard from "./ScheduleDemoCard";

interface ProductAccordionProps {
  products: Product[];
}

export default function ProductAccordion({ products }: ProductAccordionProps) {
  // Default open to the first product (01: cynbit-studio)
  const [activeId, setActiveId] = useState<string>(products[0]?.id || "cynbit-studio");

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-16">
      {/* ──────────────────────────────────────────────────────────
          Interactive 01, 02, 03 Product Drawer Accordion
          Outer container & section rows: Off-White / Studio Grey
          Inner opened cards: White Card with glowing border
         ────────────────────────────────────────────────────────── */}
      <div className="w-full rounded-[2.5rem] bg-[#ededef] border border-[#dedfe3] p-4 sm:p-6 md:p-8 shadow-xs">
        <div className="divide-y divide-[#dedfe3]">
          {products.map((product) => {
            const isActive = activeId === product.id;

            return (
              <div
                key={product.id}
                className="py-6 sm:py-8 transition-colors first:pt-2 last:pb-2 group"
              >
                {/* ── Row Header Bar (01, Title, Arrow) ── */}
                <button
                  type="button"
                  onClick={() => setActiveId(isActive ? "" : product.id)}
                  className="w-full flex items-center justify-between gap-4 text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xl py-2 cursor-pointer"
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-6 sm:gap-10">
                    {/* Index Number: 01, 02, 03 */}
                    <span
                      className={`text-3xl sm:text-4xl md:text-5xl font-mono font-bold transition-colors ${
                        isActive ? "text-gray-950" : "text-gray-400 group-hover:text-gray-700"
                      }`}
                    >
                      {product.number.replace(/[()]/g, "")}
                    </span>

                    {/* Product Name & Subtitle Preview */}
                    <div>
                      <h3
                        className={`text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight transition-colors ${
                          isActive
                            ? "text-gray-950"
                            : "text-gray-500 group-hover:text-gray-900"
                        }`}
                      >
                        {product.name}
                      </h3>
                      {!isActive && (
                        <p className="text-xs sm:text-sm text-gray-500 line-clamp-1 mt-1 font-normal hidden sm:block">
                          {product.leadHeadline}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Circular Arrow Badge */}
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? "bg-gray-950 text-white rotate-90 shadow-md"
                        : "bg-white text-gray-700 border border-[#dedfe3] group-hover:bg-gray-950 group-hover:text-white"
                    }`}
                  >
                    <span className="text-lg font-bold leading-none">↗</span>
                  </div>
                </button>

                {/* ── Expandable Drawer Content (Preserving exact ProductCard) ── */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100 mt-6 sm:mt-8"
                      : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ProductCard product={product} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          Schedule A Demo Section (Centered below the interactive list)
         ────────────────────────────────────────────────────────── */}
      <div className="relative w-full py-12 sm:py-16 flex items-center justify-center overflow-hidden">
        {/* Ambient Teal Aura Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full z-0"
          style={{
            background:
              "radial-gradient(circle, rgba(13, 148, 136, 0.35) 0%, rgba(20, 184, 166, 0.18) 45%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative z-10 w-full flex justify-center">
          <ScheduleDemoCard />
        </div>
      </div>
    </div>
  );
}

