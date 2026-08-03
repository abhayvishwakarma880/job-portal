import { HiUserPlus, HiDocumentText, HiMagnifyingGlass, HiBriefcase } from "react-icons/hi2";

const STEPS = [
  {
    step: "01",
    title: "Create Free Account",
    desc: "Register in seconds with your email and basic details.",
    icon: HiUserPlus,
    color: "bg-blue-50 text-blue-600",
  },
  {
    step: "02",
    title: "Upload Resume & Profile",
    desc: "Add your skills, experience, and upload your latest CV.",
    icon: HiDocumentText,
    color: "bg-teal-50 text-teal-600",
  },
  {
    step: "03",
    title: "Search & Filter Jobs",
    desc: "Explore top openings matching your target role and salary.",
    icon: HiMagnifyingGlass,
    color: "bg-purple-50 text-purple-600",
  },
  {
    step: "04",
    title: "Apply & Get Hired",
    desc: "One-click application direct to company hiring managers.",
    icon: HiBriefcase,
    color: "bg-amber-50 text-amber-600",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Simple Process</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">How JobHub Works</h2>
          <p className="text-slate-500 text-sm">Land your dream job in 4 easy steps</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="relative p-6 bg-slate-50/60 rounded-2xl border border-slate-200/70 text-center space-y-4 hover:shadow-lg transition-all group">
                <span className="absolute top-3 right-4 font-black text-2xl text-slate-200 group-hover:text-blue-200 transition-colors">
                  {item.step}
                </span>
                <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-2xl ${item.color} group-hover:scale-110 transition-transform`}>
                  <Icon />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
