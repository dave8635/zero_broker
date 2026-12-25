import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-black text-slate-900">
            Zero<span className="text-brand-600">Broker</span>
          </p>
          <p className="mt-2 text-sm text-slate-600">
            A broker-free, verification-first rental marketplace for Addis Ababa.
            Renters connect directly with verified owners and authorised
            representatives — no broker, no commission.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-slate-900">Renters</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li><Link href="/listings" className="hover:text-brand-700">Browse homes</Link></li>
            <li><Link href="/favorites" className="hover:text-brand-700">Saved favorites</Link></li>
            <li><Link href="/#how-it-works" className="hover:text-brand-700">How it works</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-slate-900">Owners</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li><Link href="/list-property" className="hover:text-brand-700">List your property</Link></li>
            <li><Link href="/signup" className="hover:text-brand-700">Create an account</Link></li>
            <li><Link href="/login" className="hover:text-brand-700">Sign in</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Zero Broker · Addis Ababa, Ethiopia · Built by Dawit Kumsa
      </div>
    </footer>
  );
}
