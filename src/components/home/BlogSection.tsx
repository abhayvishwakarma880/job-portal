import Link from "next/link";
import { HiCalendar, HiUser } from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

const BLOGS = [
  {
    title: "How to Crack Tech Interviews in 2026: Tips & Practice",
    date: "Aug 01, 2026",
    author: "Career Team",
    category: "Career Advice",
  },
  {
    title: "Top 10 High Paying Remote Skills to Learn This Year",
    date: "Jul 28, 2026",
    author: "Tech Editor",
    category: "Skills",
  },
  {
    title: "Resume Writing Hacks: Stand Out to HR Recruiter in 5 Sec",
    date: "Jul 22, 2026",
    author: "HR Expert",
    category: "Resume Guide",
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Latest Insights</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Career Tips & Articles</h2>
            <p className="text-slate-500 text-sm mt-1">Expert advice to boost your interview success</p>
          </div>
          <Link href={ROUTES.CAREER_TIPS} className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
            <span>Read All Articles</span> &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOGS.map((blog, idx) => (
            <div key={idx} className="p-6 bg-slate-50/70 rounded-2xl border border-slate-200/80 hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group cursor-pointer">
              <div className="space-y-3">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[11px] font-bold rounded-md">
                  {blog.category}
                </span>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors leading-snug">
                  {blog.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-medium pt-3 border-t border-slate-200/60">
                <span className="flex items-center gap-1"><HiCalendar /> {blog.date}</span>
                <span className="flex items-center gap-1"><HiUser /> {blog.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
