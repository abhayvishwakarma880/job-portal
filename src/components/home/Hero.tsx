"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  HiMagnifyingGlass,
  HiMapPin,
  HiFolder,
  HiAcademicCap,
  HiBriefcase,
  HiBuildingOffice2,
  HiUsers,
  HiSparkles,
  HiArrowRight,
} from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";
import ManBinoculars from "@/assets/ManLookingThroughBinoculars.svg";

const POPULAR_TAGS = [
  "React Developer",
  "Node.js",
  "Java",
  "Flutter",
  "Remote",
  "Work From Home",
];

const COMPANY_LOGOS = [
  { name: "Google", logo: "G" },
  { name: "Microsoft", logo: "MS" },
  { name: "Amazon", logo: "a" },
  { name: "TCS", logo: "TCS" },
  { name: "Infosys", logo: "Infy" },
];

export default function Hero() {
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [experience, setExperience] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for:", { jobTitle, location, category, experience });
  };

  const handleTagClick = (tag: string) => {
    setJobTitle(tag);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-teal-800 to-emerald-950 text-white pt-24 pb-16 lg:pt-28 lg:pb-18 border-none">
      {/* Decorative Brand Glow Blobs */}
      <div className="absolute top-0 left-10 w-[450px] h-[450px] bg-teal-400/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[450px] h-[450px] bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px]">

          {/* ──────── LEFT SIDE (60%) ──────── */}
          <div className="lg:col-span-7 space-y-7 text-left">

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Find Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-100 to-white">
                  Dream Job
                </span>{" "}
                Today
              </h1>
              <p className="text-lg sm:text-xl font-medium text-teal-100/90 leading-snug">
                Explore thousands of verified jobs from trusted companies across India.
              </p>
              <p className="text-sm sm:text-base text-teal-100/75 max-w-xl font-normal leading-relaxed">
                Search jobs by title, company, location, or skills and apply with just one click.
              </p>
            </div>

            {/* ── SEARCH BAR (Crisp White Card) ── */}
            <form
              onSubmit={handleSearch}
              className="bg-white p-3 sm:p-4 rounded-2xl shadow-2xl text-slate-800 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                
                {/* Field 1: Job Title */}
                <div className="flex items-center gap-2.5 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white transition-all">
                  <HiMagnifyingGlass className="text-slate-400 text-lg shrink-0" />
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Job Title or Skill"
                    className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Field 2: Location */}
                <div className="flex items-center gap-2.5 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white transition-all">
                  <HiMapPin className="text-slate-400 text-lg shrink-0" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City (e.g. Lucknow)"
                    className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Field 3: Category */}
                <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white transition-all">
                  <HiFolder className="text-slate-400 text-lg shrink-0" />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-700 outline-none font-medium cursor-pointer"
                  >
                    <option value="">Category</option>
                    <option value="IT">IT & Software</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Design">Design</option>
                    <option value="Finance">Finance</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">Human Resources</option>
                  </select>
                </div>

                {/* Field 4: Experience */}
                <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white transition-all">
                  <HiAcademicCap className="text-slate-400 text-lg shrink-0" />
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-700 outline-none font-medium cursor-pointer"
                  >
                    <option value="">Experience</option>
                    <option value="fresher">Fresher</option>
                    <option value="1-3">1 - 3 Years</option>
                    <option value="3-5">3 - 5 Years</option>
                    <option value="5+">5+ Years</option>
                  </select>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full sm:flex-1 h-12 bg-[#0F766E] hover:bg-teal-800 text-white font-bold text-base rounded-xl transition-all shadow-md shadow-teal-900/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <HiMagnifyingGlass className="text-xl" />
                  <span>Search Jobs</span>
                </button>
                <Link
                  href={ROUTES.JOBS}
                  className="w-full sm:w-auto h-11 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Browse Companies</span>
                  <HiArrowRight className="text-base" />
                </Link>
              </div>
            </form>

            {/* ── POPULAR SEARCHES (Clickable Chips) ── */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-teal-100/80 mr-1">
                Popular Searches:
              </span>
              {POPULAR_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className="px-3.5 py-1.5 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-lg border border-white/25 transition-all cursor-pointer backdrop-blur-md shadow-2xs"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* ── HERO STATS (Trust Badges) ── */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/20">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-emerald-300">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <HiBriefcase className="text-base" />
                  </div>
                  <span className="text-2xl font-black text-white">
                    50K+
                  </span>
                </div>
                <p className="text-xs text-teal-100/80 font-medium pl-10">
                  Active Jobs
                </p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-teal-200">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <HiBuildingOffice2 className="text-base" />
                  </div>
                  <span className="text-2xl font-black text-white">
                    1200+
                  </span>
                </div>
                <p className="text-xs text-teal-100/80 font-medium pl-10">Companies</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-cyan-200">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <HiUsers className="text-base" />
                  </div>
                  <span className="text-2xl font-black text-white">
                    300K+
                  </span>
                </div>
                <p className="text-xs text-teal-100/80 font-medium pl-10">Candidates</p>
              </div>
            </div>

          </div>

          {/* ──────── RIGHT SIDE (40%) ──────── */}
          <div className="lg:col-span-5 relative flex items-center justify-center">

            {/* Backdrop Card Container */}
            <div className="relative w-full max-w-md aspect-square bg-white/15 backdrop-blur-md rounded-3xl p-6 flex flex-col justify-end border-2 border-white/25 shadow-2xl overflow-hidden">
              
              {/* ── ANIMATED SVG ILLUSTRATION (ManLookingThroughBinoculars) ── */}
              <div className="absolute inset-0 flex items-center justify-center p-6 pb-20 z-10 pointer-events-none">
                <Image
                  src={ManBinoculars}
                  alt="Candidate Looking Through Binoculars"
                  className="w-full h-full object-contain drop-shadow-2xl"
                  priority
                />
              </div>

              {/* Company Logos Row Pinned To Bottom */}
              <div className="relative z-20 pt-4 border-t border-white/20 bg-teal-950/50 backdrop-blur-md -mx-6 -mb-6 p-4 mt-auto">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-100/80 mb-2 text-center">
                  Trusted by 1200+ Top Companies
                </p>
                <div className="flex items-center justify-around gap-2 text-white font-extrabold text-xs opacity-95">
                  {COMPANY_LOGOS.map((comp) => (
                    <span key={comp.name} className="tracking-tight">
                      {comp.name}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
