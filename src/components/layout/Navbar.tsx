"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import {
  HiOutlineBriefcase,
  HiOutlineBell,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const NAV_LINKS = [
  { label: "Home",        href: ROUTES.HOME },
  { label: "Find Jobs",   href: ROUTES.JOBS },
  { label: "Companies",   href: ROUTES.COMPANIES },
  { label: "Career Tips", href: ROUTES.CAREER_TIPS },
  { label: "About",       href: ROUTES.ABOUT },
  { label: "Contact",     href: ROUTES.CONTACT },
];

const PROFILE_DROPDOWN = [
  { label: "My Profile",   href: ROUTES.PROFILE },
  { label: "Applied Jobs", href: ROUTES.APPLIED_JOBS },
  { label: "Saved Jobs",   href: ROUTES.SAVED_JOBS },
  { label: "Settings",     href: ROUTES.SETTINGS },
];

// Replace with real auth state later
const isLoggedIn = false;
const user = { name: "Abhay Singh" };

export default function Navbar() {
  const pathname                        = usePathname();
  const [scrolled, setScrolled]         = useState(false);
  const [drawerOpen, setDrawerOpen]     = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef                     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Seamless Brand Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 border-none ${
          scrolled
            ? "bg-[#0F766E]/95 backdrop-blur-md shadow-md"
            : "bg-transparent shadow-none"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <Link href={ROUTES.HOME} className="flex items-center gap-2.5 shrink-0">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 text-white backdrop-blur-md border border-white/30 shadow-md">
              <HiOutlineBriefcase className="text-white text-xl" />
            </span>
            <span className="text-2xl font-black text-white tracking-tight">
              Job<span className="text-teal-200">Function</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-1.5">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-4 py-2 text-sm transition-all duration-200 rounded-lg ${
                      active
                        ? "text-white bg-white/25 font-bold shadow-2xs backdrop-blur-md border border-white/20"
                        : "text-teal-100 hover:text-white hover:bg-white/15 font-semibold"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                {/* Bell */}
                <Link
                  href={ROUTES.NOTIFICATIONS}
                  className="relative p-2 rounded-lg text-teal-100 hover:text-white hover:bg-white/15 transition-colors"
                >
                  <HiOutlineBell className="text-xl" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full" />
                </Link>

                {/* Profile Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/15 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-white text-[#0F766E] flex items-center justify-center text-sm font-bold shadow-xs">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {user.name.split(" ")[0]}
                    </span>
                    <HiOutlineChevronDown
                      className={`text-teal-200 text-sm transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 text-slate-800">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-bold text-slate-900">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Job Seeker
                        </p>
                      </div>
                      {PROFILE_DROPDOWN.map(({ label, href }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0F766E] hover:bg-teal-50 transition-colors"
                        >
                          {label}
                        </Link>
                      ))}
                      <div className="border-t border-gray-100 mt-1">
                        <button className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors">
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  href={ROUTES.LOGIN}
                  className="px-5 py-2 text-sm font-bold text-white border-2 border-white/40 rounded-lg hover:bg-white/15 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  href={ROUTES.REGISTER}
                  className="px-5 py-2 text-sm font-black text-[#0F766E] bg-white hover:bg-teal-50 rounded-lg shadow-md transition-all duration-200"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex lg:hidden p-2 rounded-lg text-teal-100 hover:text-white hover:bg-white/15 transition-colors"
            aria-label="Open menu"
          >
            <HiBars3 className="text-2xl" />
          </button>
        </div>
      </nav>

      {/* ── Drawer Overlay ── */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ── Mobile Drawer ── */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-[#0F766E] text-white z-50 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 h-20 border-b border-teal-700/60">
          <Link
            href={ROUTES.HOME}
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-2"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 text-white">
              <HiOutlineBriefcase className="text-white text-lg" />
            </span>
            <span className="text-lg font-extrabold text-white">
              Job<span className="text-teal-200">Hub</span>
            </span>
          </Link>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-lg text-teal-100 hover:text-white hover:bg-white/15 transition-colors"
          >
            <HiXMark className="text-xl" />
          </button>
        </div>

        {/* Drawer Links */}
        <div className="px-4 py-4 flex flex-col gap-1.5">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "text-white bg-white/20 font-bold shadow-2xs"
                    : "text-teal-100 hover:text-white hover:bg-white/10"
                }`}
              >
                <span>{label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-teal-200" />}
              </Link>
            );
          })}
        </div>

        {/* Drawer Auth Buttons */}
        {!isLoggedIn && (
          <div className="absolute bottom-8 left-0 right-0 px-5 flex flex-col gap-3">
            <Link
              href={ROUTES.LOGIN}
              onClick={() => setDrawerOpen(false)}
              className="w-full text-center py-2.5 text-sm font-bold text-white border-2 border-white/40 rounded-lg hover:bg-white/15 transition-colors"
            >
              Login
            </Link>
            <Link
              href={ROUTES.REGISTER}
              onClick={() => setDrawerOpen(false)}
              className="w-full text-center py-2.5 text-sm font-black text-[#0F766E] bg-white rounded-lg shadow-md hover:bg-teal-50 transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
