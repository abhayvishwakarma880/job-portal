import Link from "next/link";
import { HiBuildingOffice2, HiStar } from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const TOP_COMPANIES = [
  { name: "Google India", jobs: "140+ Jobs", rating: "4.8", logo: "G", bg: "bg-slate-900 text-white" },
  { name: "Microsoft", jobs: "95+ Jobs", rating: "4.7", logo: "MS", bg: "bg-blue-600 text-white" },
  { name: "Amazon", jobs: "210+ Jobs", rating: "4.6", logo: "a", bg: "bg-amber-600 text-white" },
  { name: "TCS", jobs: "450+ Jobs", rating: "4.3", logo: "TCS", bg: "bg-teal-700 text-white" },
  { name: "Infosys", jobs: "320+ Jobs", rating: "4.2", logo: "Infy", bg: "bg-indigo-600 text-white" },
  { name: "Wipro", jobs: "180+ Jobs", rating: "4.1", logo: "W", bg: "bg-emerald-600 text-white" },
];

export default function TopCompanies() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Top Employers</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Top Hiring Companies</h2>
            <p className="text-slate-500 text-sm mt-1">Direct hiring from India's most trusted brands</p>
          </div>
          <Link href={ROUTES.COMPANIES} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
            <span>Explore All Companies</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOP_COMPANIES.map((company, idx) => (
            <div key={idx} className="p-6 bg-slate-50/70 rounded-2xl border border-slate-200/80 hover:shadow-lg transition-all flex items-center justify-between gap-4 group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base shadow-xs ${company.bg}`}>
                  {company.logo}
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">{company.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-amber-500"><HiStar /> {company.rating}</span>
                    <span>•</span>
                    <span className="font-medium text-slate-600">{company.jobs}</span>
                  </div>
                </div>
              </div>

              <span className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                View
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
