import Link from "next/link";
import { HiOutlineBriefcase } from "react-icons/hi2";
import { ROUTES } from "@/constants/routes";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href={ROUTES.HOME} className="flex items-center gap-2">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand">
                <HiOutlineBriefcase className="text-white text-xl" />
              </span>
              <span className="text-xl font-bold text-white">
                Job<span className="text-brand">Hub</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Your trusted partner in finding career opportunities and top talent. Discover thousands of job listings with seamless applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">For Candidates</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={ROUTES.JOBS} className="hover:text-brand transition-colors">Browse Jobs</Link></li>
              <li><Link href={ROUTES.COMPANIES} className="hover:text-brand transition-colors">Browse Companies</Link></li>
              <li><Link href={ROUTES.CAREER_TIPS} className="hover:text-brand transition-colors">Career Advice</Link></li>
              <li><Link href={ROUTES.SAVED_JOBS} className="hover:text-brand transition-colors">Saved Jobs</Link></li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">For Employers</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="#" className="hover:text-brand transition-colors">Post a Job</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Talent Search</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Pricing Plans</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Employer Dashboard</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href={ROUTES.ABOUT} className="hover:text-brand transition-colors">About Us</Link></li>
              <li><Link href={ROUTES.CONTACT} className="hover:text-brand transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-brand transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} JobHub. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-400 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-slate-400 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-slate-400 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}