import { HiBriefcase, HiBuildingOffice2, HiUsers, HiCheckCircle } from "react-icons/hi2";

const STATS = [
  { value: "50,000+", label: "Active Job Listings", icon: HiBriefcase, color: "text-blue-600" },
  { value: "1,200+", label: "Verified Companies", icon: HiBuildingOffice2, color: "text-teal-600" },
  { value: "300,000+", label: "Registered Job Seekers", icon: HiUsers, color: "text-purple-600" },
  { value: "98%", label: "Successful Hires", icon: HiCheckCircle, color: "text-emerald-600" },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="space-y-2 p-4">
                <div className={`w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-2xl mx-auto ${stat.color}`}>
                  <Icon />
                </div>
                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">{stat.value}</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
