import Link from "next/link";
import {
  HiCodeBracket,
  HiChartBar,
  HiPencilSquare,
  HiCurrencyDollar,
  HiBriefcase,
  HiMegaphone,
  HiSquare3Stack3D,
  HiCpuChip
} from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const CATEGORIES = [
  { name: "Software & IT", count: "1,420+ Openings", icon: HiCodeBracket, color: "text-blue-600 bg-blue-50" },
  { name: "Marketing & Sales", count: "850+ Openings", icon: HiMegaphone, color: "text-purple-600 bg-purple-50" },
  { name: "Design & Creative", count: "520+ Openings", icon: HiPencilSquare, color: "text-pink-600 bg-pink-50" },
  { name: "Finance & Accounting", count: "640+ Openings", icon: HiCurrencyDollar, color: "text-emerald-600 bg-emerald-50" },
  { name: "Customer Support", count: "390+ Openings", icon: HiBriefcase, color: "text-amber-600 bg-amber-50" },
  { name: "Analytics & Data Science", count: "480+ Openings", icon: HiChartBar, color: "text-indigo-600 bg-indigo-50" },
  { name: "Project Management", count: "310+ Openings", icon: HiSquare3Stack3D, color: "text-teal-600 bg-teal-50" },
  { name: "Hardware & Core Eng.", count: "270+ Openings", icon: HiCpuChip, color: "text-orange-600 bg-orange-50" },
];

export default function PopularCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Categories</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Explore Popular Categories</h2>
            <p className="text-slate-500 text-sm mt-1">Discover opportunities across top industries in India</p>
          </div>
          <Link href={ROUTES.JOBS} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
            <span>View All Categories</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="p-4 sm:p-6 bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200/80 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 ${cat.color} group-hover:scale-110 transition-transform`}>
                  <Icon />
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-base leading-snug">{cat.name}</h3>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1 font-medium">{cat.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
