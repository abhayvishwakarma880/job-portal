import Link from "next/link";
import { HiBuildingOffice2, HiMapPin, HiClock } from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const LATEST_JOBS = [
  {
    title: "Java Backend Developer",
    company: "TCS Consultancy",
    location: "Pune, MH",
    salary: "₹10 - ₹15 LPA",
    type: "Full-Time",
    time: "10 mins ago",
  },
  {
    title: "React Native Mobile Engineer",
    company: "MobileFirst Tech",
    location: "Noida / Remote",
    salary: "₹12 - ₹18 LPA",
    type: "Remote",
    time: "45 mins ago",
  },
  {
    title: "Data Analyst",
    company: "Analytics Quotient",
    location: "Bengaluru, KA",
    salary: "₹7 - ₹10 LPA",
    type: "Full-Time",
    time: "2 hours ago",
  },
  {
    title: "HR Talent Acquisition Specialist",
    company: "PeopleFirst HR",
    location: "Lucknow, UP",
    salary: "₹5 - ₹8 LPA",
    type: "Full-Time",
    time: "3 hours ago",
  },
];

export default function LatestJobs() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Recent Updates</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Latest Job Postings</h2>
            <p className="text-slate-500 text-sm mt-1">Fresh job opportunities posted today</p>
          </div>
          <Link href={ROUTES.JOBS} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
            <span>View All Recent Jobs</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LATEST_JOBS.map((job, idx) => (
            <div key={idx} className="p-5 bg-white rounded-xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-md">{job.type}</span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium"><HiClock /> {job.time}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base hover:text-blue-600 transition-colors cursor-pointer">{job.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1"><HiBuildingOffice2 className="text-slate-400" /> {job.company}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><HiMapPin className="text-slate-400" /> {job.location}</span>
                </div>
              </div>

              <div className="text-right space-y-2 shrink-0">
                <p className="font-extrabold text-sm text-slate-900">{job.salary}</p>
                <button className="px-3.5 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
