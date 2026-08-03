import Link from "next/link";
import { HiBuildingOffice2, HiMapPin, HiCheckBadge } from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const FEATURED_JOBS = [
  {
    title: "Senior Full Stack Engineer",
    company: "TechCorp Solutions",
    location: "Bengaluru (Remote)",
    type: "Full-Time",
    salary: "₹18 - ₹25 LPA",
    tags: ["React", "Next.js", "Node.js"],
    badge: "Featured",
    bg: "bg-blue-600",
  },
  {
    title: "UI/UX Product Designer",
    company: "Creative Studio India",
    location: "Mumbai, MH",
    type: "Full-Time",
    salary: "₹12 - ₹16 LPA",
    tags: ["Figma", "UI Design", "User Research"],
    badge: "Urgent",
    bg: "bg-emerald-600",
  },
  {
    title: "Digital Marketing Manager",
    company: "Growth Media Group",
    location: "Gurugram / Remote",
    type: "Full-Time",
    salary: "₹10 - ₹14 LPA",
    tags: ["SEO", "Google Ads", "Content"],
    badge: "Remote",
    bg: "bg-purple-600",
  },
];

export default function FeaturedJobs() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Top Roles</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Featured Job Openings</h2>
            <p className="text-slate-500 text-sm mt-1">Handpicked high-paying opportunities from verified employers</p>
          </div>
          <Link href={ROUTES.JOBS} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
            <span>Browse All Jobs</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_JOBS.map((job, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 text-white text-[11px] font-bold rounded-full ${job.bg}`}>
                    {job.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-900">{job.salary}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer flex items-center gap-1.5">
                    <span>{job.title}</span>
                    <HiCheckBadge className="text-blue-500 text-base shrink-0" />
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><HiBuildingOffice2 className="text-slate-400" /> {job.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><HiMapPin className="text-slate-400" /> {job.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((tag, i) => (
                    <span key={i} className="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors shrink-0 cursor-pointer shadow-xs">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
