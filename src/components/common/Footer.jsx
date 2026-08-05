import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div><p className="text-lg font-bold text-white">BloodCare</p><p className="mt-1 text-sm">Connecting donors with people in need.</p></div>
        <div className="flex gap-5 text-sm"><Link to="/donors">Find donors</Link><Link to="/requests">Requests</Link><Link to="/about">About</Link></div>
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs">© {new Date().getFullYear()} BloodCare. All rights reserved.</p>
    </footer>
  );
}