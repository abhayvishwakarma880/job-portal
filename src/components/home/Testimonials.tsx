import { HiStar } from "react-icons/hi2";

const REVIEWS = [
  {
    name: "Aman Sharma",
    role: "Software Engineer at Google",
    comment: "JobHub made my job search effortless. Within 2 weeks of creating my profile, I received 3 interview calls!",
    avatar: "A",
  },
  {
    name: "Priya Verma",
    role: "UI/UX Designer at Amazon",
    comment: "The one-click application feature and direct recruiter responses saved me so much time. Highly recommended!",
    avatar: "P",
  },
  {
    name: "Rohan Gupta",
    role: "Backend Developer at TCS",
    comment: "Clean interface, verified job listings, and zero spam! Best job portal for freshers and experienced pros.",
    avatar: "R",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">Testimonials</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">What Candidates Say</h2>
          <p className="text-slate-500 text-sm">Real stories from job seekers who found their dream careers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-amber-400 text-sm gap-1">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-normal italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
                  <p className="text-xs text-slate-500">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
