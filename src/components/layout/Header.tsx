"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: NavDropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "COMPANY",
    dropdown: [
      { label: "About Us", href: "/#about", description: "Learn about Cynbit's mission and team" },
      { label: "Core Team", href: "/#team", description: "The architects and engineers behind Cynbit" },
      { label: "Careers", href: "mailto:opportunities@cynbit.in", description: "Build the future of digital software with us" },
    ],
  },
  {
    label: "EXPERTISE",
    dropdown: [
      { label: "Our Services", href: "/#services", description: "Full-cycle digital transformation & engineering" },
      { label: "Cloud Architecture", href: "/#cloud", description: "High-throughput and fault-tolerant infrastructure" },
      { label: "AI & Machine Learning", href: "/#ai", description: "Enterprise AI models and intelligent workflows" },
    ],
  },
  {
    label: "BITELEVATE",
    dropdown: [
      {
        label: "Student Diaries",
        href: "/student-diaries",
        description: "Raw reflections & engineering journeys from our students",
        badge: "Revamp",
      },
      {
        label: "Cohorts & Mentorship",
        href: "https://cynbit.in",
        description: "Intensive hands-on training for future software architects",
      },
    ],
  },
  {
    label: "BLOG",
    href: "/#blog",
  },
  {
    label: "CONTACT",
    href: "/#contact",
  },
];

export default function Header() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedDropdown, setMobileExpandedDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close dropdown on click outside or escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setMobileExpandedDropdown(null);
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const toggleDropdown = (label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileExpandedDropdown((prev) => (prev === label ? null : label));
  };

  // Determine if a dropdown contains the active route
  const isDropdownActive = (item: NavItem) => {
    if (!item.dropdown) return false;
    return item.dropdown.some((sub) => sub.href === pathname);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[#fbfcfc]/95 backdrop-blur-md border-b border-gray-200/80 transition-colors"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex items-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-sm transition-opacity hover:opacity-90"
            aria-label="Cynbit Home"
          >
            <Image
              src="/logo-cynbit.svg"
              alt="Cynbit Technologies Logo"
              width={160}
              height={42}
              className="h-10 w-auto object-contain max-h-10"
              priority
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center space-x-7 lg:space-x-10"
          role="navigation"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const hasDropdown = Boolean(item.dropdown);
            const isOpen = activeDropdown === item.label;
            const active = item.href ? pathname === item.href : isDropdownActive(item);

            if (hasDropdown) {
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.label)}
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors py-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs ${
                      active || isOpen
                        ? "text-[#006067]"
                        : "text-[#2b3035] hover:text-[#006067]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#006067]" : "text-gray-500"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {isOpen && (
                    <div
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-64 rounded-xl bg-white border border-gray-100 shadow-xl shadow-gray-900/5 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                      role="menu"
                    >
                      {item.dropdown?.map((subItem) => {
                        const isSubActive = pathname === subItem.href;
                        return (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            role="menuitem"
                            onClick={closeAllMenus}
                            className={`block px-4 py-2.5 transition-colors ${
                              isSubActive
                                ? "bg-[#e6f4f2]/70 text-[#006067]"
                                : "text-gray-700 hover:bg-[#edf5f4] hover:text-[#006067]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold tracking-wide">
                                {subItem.label}
                              </span>
                              {subItem.badge && (
                                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-[#006067] text-white">
                                  {subItem.badge}
                                </span>
                              )}
                            </div>
                            {subItem.description && (
                              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                                {subItem.description}
                              </p>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href || "/"}
                onClick={closeAllMenus}
                className={`text-xs font-semibold tracking-[0.16em] uppercase transition-colors py-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] rounded-xs ${
                  active
                    ? "text-[#006067]"
                    : "text-[#2b3035] hover:text-[#006067]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Join Us Button */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="https://cynbit.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#006067] hover:bg-[#004e54] text-white text-xs font-bold uppercase tracking-[0.15em] shadow-xs hover:shadow-md transition-all duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067] focus-visible:ring-offset-2"
          >
            JOIN US
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg text-gray-700 hover:text-[#006067] hover:bg-gray-100 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#006067]"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bottom-0 bg-white/98 backdrop-blur-lg border-t border-gray-200 z-40 overflow-y-auto px-6 py-6 flex flex-col justify-between animate-in fade-in duration-200">
          <div className="space-y-4">
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown);
              const isExpanded = mobileExpandedDropdown === item.label;
              const active = item.href ? pathname === item.href : isDropdownActive(item);

              if (hasDropdown) {
                return (
                  <div key={item.label} className="border-b border-gray-100 pb-3">
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(item.label)}
                      className="w-full flex items-center justify-between py-2 text-sm font-semibold tracking-wider text-left text-[#2b3035]"
                    >
                      <span className={active ? "text-[#006067]" : ""}>
                        {item.label}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#006067]" : "text-gray-400"
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 pl-4 space-y-2.5">
                        {item.dropdown?.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block py-1.5 text-xs font-medium transition-colors ${
                              pathname === subItem.href
                                ? "text-[#006067] font-semibold"
                                : "text-gray-600 hover:text-[#006067]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{subItem.label}</span>
                              {subItem.badge && (
                                <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-[#006067] text-white">
                                  {subItem.badge}
                                </span>
                              )}
                            </div>
                            {subItem.description && (
                              <p className="text-[10px] text-gray-400 mt-0.5">
                                {subItem.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={item.label} className="border-b border-gray-100 pb-3">
                  <Link
                    href={item.href || "/"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 text-sm font-semibold tracking-wider transition-colors ${
                      active ? "text-[#006067]" : "text-[#2b3035] hover:text-[#006067]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="pt-6 pb-4">
            <Link
              href="https://cynbit.in"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center py-3 rounded-full bg-[#006067] hover:bg-[#004e54] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors"
            >
              JOIN US
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

