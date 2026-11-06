import ProductAccordion from "./ProductAccordion";
import { productsData } from "@/data/products";

export default function ProductSuite() {
  return (
    <section
      id="products"
      className="relative w-full bg-[#fbfcfc] transition-colors pb-40 sm:pb-48 md:pb-56"
      aria-label="Cynbit Product Suite"
    >
      {/* Editorial Header matching Zales 'OUR WORKS' reference layout */}
      <div className="pt-20 md:pt-28 pb-12 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-10 lg:gap-14">
          {/* Left Side: Subtitle Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-normal leading-relaxed max-w-[340px] sm:max-w-[400px] md:max-w-[460px] shrink-0 text-left">
            We build specialized{" "}
            <span className="text-[#006067] font-semibold">SaaS ecosystems</span>{" "}
            and AI-powered platforms designed to bridge the gap between individual potential and enterprise excellence.
          </p>

          {/* Right Side: Ultra-Bold Extended Headline (matching Zales 'OUR WORKS' bold font and right-side position) */}
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black uppercase text-gray-950 leading-[0.92] w-full flex-1 text-right"
            style={{
              letterSpacing: "-0.035em",
            }}
          >
            THE{" "}
            <span className="italic font-black text-[#006067]">
              CYNBIT PRODUCT
            </span>
            <br />
            ECOSYSTEM
          </h2>
        </div>
      </div>

      {/* Interactive 01, 02, 03 Expandable Product Showcase */}
      <ProductAccordion products={productsData} />
    </section>
  );
}
