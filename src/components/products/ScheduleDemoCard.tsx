"use client";

import { useState } from "react";
import { Rocket, Building2, Sparkles, Check, ArrowRight } from "lucide-react";
import GlassWaterOrb, { ProductType } from "./GlassWaterOrb";

export default function ScheduleDemoCard() {
  const [selectedProduct, setSelectedProduct] = useState<ProductType>("studio");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    message: "",
  });

  const getThemeDetails = () => {
    switch (selectedProduct) {
      case "studio":
        return {
          accentColor: "#047857",
          btnBg: "bg-[#047857] hover:bg-[#036549]",
          shadow: "shadow-[0_8px_25px_rgba(4,120,87,0.35)] hover:shadow-[0_12px_30px_rgba(4,120,87,0.45)]",
          btnText: "REQUEST STUDIO DEMO",
          pillClass: "border-[#047857] text-[#047857] ring-2 ring-[#047857]/20",
          badgeBg: "bg-[#047857]",
        };
      case "tenantease":
        return {
          accentColor: "#0284c7",
          btnBg: "bg-[#0284c7] hover:bg-[#0369a1]",
          shadow: "shadow-[0_8px_25px_rgba(2,132,199,0.35)] hover:shadow-[0_12px_30px_rgba(2,132,199,0.45)]",
          btnText: "REQUEST TENANTEASE DEMO",
          pillClass: "border-[#0284c7] text-[#0284c7] ring-2 ring-[#0284c7]/20",
          badgeBg: "bg-[#0284c7]",
        };
      case "revio":
        return {
          accentColor: "#7c3aed",
          btnBg: "bg-[#7c3aed] hover:bg-[#6d28d9]",
          shadow: "shadow-[0_8px_25px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_30px_rgba(124,58,237,0.45)]",
          btnText: "REQUEST REVIO DEMO",
          pillClass: "border-[#7c3aed] text-[#7c3aed] ring-2 ring-[#7c3aed]/20",
          badgeBg: "bg-[#7c3aed]",
        };
    }
  };

  const theme = getThemeDetails();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-6xl mx-auto rounded-[2.5rem] bg-white/90 backdrop-blur-2xl text-gray-900 p-6 sm:p-8 md:p-10 lg:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.06)] border border-white/80 relative overflow-hidden transition-all duration-700">
      {/* ──────────────────────────────────────────────────────────
          Ambient Dynamic Internal Aura behind the 2-column container
         ────────────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full transition-all duration-700 ease-out opacity-25"
        style={{
          background: `radial-gradient(circle, ${theme.accentColor} 0%, transparent 70%)`,
          filter: "blur(50px)",
        }}
      />

      {/* ──────────────────────────────────────────────────────────
          2-Column Split: Left = Glass Water Orb | Right = Book Demo Form
         ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        {/* Left Column: Rotating Glass Water Orb */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-4 lg:py-0">
          <GlassWaterOrb
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
          />
        </div>

        {/* Right Column: Book My Demo Form */}
        <div className="lg:col-span-7">
          {/* Header */}
          <div className="text-left">
            <span
              className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase block transition-colors duration-500"
              style={{ color: theme.accentColor }}
            >
              BOOK A SPECIALIZED DEMO
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-gray-950 mt-1 uppercase">
              Schedule A Live Walkthrough
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-lg leading-relaxed">
              Select a product to view its living resonance orb. Our engineering team will prepare an institutional-grade demonstration tailored to your workflow.
            </p>
          </div>

          {submitted ? (
            <div className="my-8 text-center py-8 px-6 bg-white/80 backdrop-blur-md rounded-2xl border border-black/5 shadow-xs">
              <div
                className="w-12 h-12 rounded-full text-white flex items-center justify-center mx-auto mb-3 shadow-sm transition-colors duration-500"
                style={{ backgroundColor: theme.accentColor }}
              >
                <Check size={24} />
              </div>
              <h4 className="text-lg font-bold text-gray-900">Demo Request Confirmed</h4>
              <p className="text-xs text-gray-600 mt-1.5 max-w-md mx-auto leading-relaxed">
                Thank you! Our product architecture team will contact you shortly to coordinate a personalized walkthrough for{" "}
                <span className="font-semibold text-gray-900 uppercase">
                  {selectedProduct}
                </span>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 text-xs font-bold hover:underline uppercase tracking-wider transition-colors"
                style={{ color: theme.accentColor }}
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Product Selector Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* Studio Tab */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct("studio")}
                  className={`relative flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 border ${
                    selectedProduct === "studio"
                      ? "border-[#047857] bg-white text-[#047857] shadow-xs ring-2 ring-[#047857]/20"
                      : "border-black/5 bg-gray-50 text-gray-600 hover:bg-white hover:text-gray-900"
                  }`}
                >
                  <Rocket
                    size={14}
                    className={selectedProduct === "studio" ? "text-[#047857]" : "text-gray-400"}
                  />
                  <span>STUDIO</span>
                  {selectedProduct === "studio" && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#047857] text-white flex items-center justify-center shadow-xs">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </button>

                {/* TenantEase Tab */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct("tenantease")}
                  className={`relative flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 border ${
                    selectedProduct === "tenantease"
                      ? "border-[#0284c7] bg-white text-[#0284c7] shadow-xs ring-2 ring-[#0284c7]/20"
                      : "border-black/5 bg-gray-50 text-gray-600 hover:bg-white hover:text-gray-900"
                  }`}
                >
                  <Building2
                    size={14}
                    className={selectedProduct === "tenantease" ? "text-[#0284c7]" : "text-gray-400"}
                  />
                  <span>TENANTEASE</span>
                  {selectedProduct === "tenantease" && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0284c7] text-white flex items-center justify-center shadow-xs">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </button>

                {/* Revio Tab */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct("revio")}
                  className={`relative flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 border ${
                    selectedProduct === "revio"
                      ? "border-[#7c3aed] bg-white text-[#7c3aed] shadow-xs ring-2 ring-[#7c3aed]/20"
                      : "border-black/5 bg-gray-50 text-gray-600 hover:bg-white hover:text-gray-900"
                  }`}
                >
                  <Sparkles
                    size={14}
                    className={selectedProduct === "revio" ? "text-[#7c3aed]" : "text-gray-400"}
                  />
                  <span>REVIO</span>
                  {selectedProduct === "revio" && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shadow-xs">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </button>
              </div>

              {/* Row 1: Full Name & Work Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[9px] font-bold tracking-[0.14em] uppercase text-gray-700 mb-1">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Thorne"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full py-2.5 px-4 rounded-xl bg-gray-50/80 focus:bg-white border border-black/5 focus:border-stone-900 text-xs text-gray-900 placeholder-gray-400 outline-hidden transition-all shadow-2xs"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold tracking-[0.14em] uppercase text-gray-700 mb-1">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    className="w-full py-2.5 px-4 rounded-xl bg-gray-50/80 focus:bg-white border border-black/5 focus:border-stone-900 text-xs text-gray-900 placeholder-gray-400 outline-hidden transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Company Name */}
              <div>
                <label className="block text-[9px] font-bold tracking-[0.14em] uppercase text-gray-700 mb-1">
                  COMPANY NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Innovations Corp"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-50/80 focus:bg-white border border-black/5 focus:border-stone-900 text-xs text-gray-900 placeholder-gray-400 outline-hidden transition-all shadow-2xs"
                />
              </div>

              {/* Row 3: How Can We Help? */}
              <div>
                <label className="block text-[9px] font-bold tracking-[0.14em] uppercase text-gray-700 mb-1">
                  HOW CAN WE HELP?
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us about your property portfolio, developer growth, or reputation architecture needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full py-2.5 px-4 rounded-xl bg-gray-50/80 focus:bg-white border border-black/5 focus:border-stone-900 text-xs text-gray-900 placeholder-gray-400 outline-hidden transition-all resize-none shadow-2xs"
                />
              </div>

              {/* Submit Button with Dynamic Theme Color & Shadow */}
              <div className="pt-1">
                <button
                  type="submit"
                  className={`w-full py-3.5 px-5 rounded-full ${theme.btnBg} ${theme.shadow} text-white text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.99] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2`}
                >
                  <span>{theme.btnText}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
