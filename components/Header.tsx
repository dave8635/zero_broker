import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          Zero<span className="text-brand-600">Broker</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 sm:flex">
          <Link href="/listings" className="hover:text-brand-700">Browse homes</Link>
          <Link href="/#how-it-works" className="hover:text-brand-700">How it works</Link>
          <Link href="/favorites" className="hover:text-brand-700">Favorites</Link>
          <Link href="/login" className="hover:text-brand-700">Sign in</Link>
        </nav>
        <Link
          href="/list-property"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          List your property
        </Link>
      </div>
    </header>
  );
}
