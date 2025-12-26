import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo / Name */}
        <Link href="/" className="text-xl font-bold text-white">
          Rahul Jagtap
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-6 text-gray-300">
          <Link href="/" className="hover:text-sky-400">Home</Link>
          <Link href="/about" className="hover:text-sky-400">About</Link>
          <Link href="/skills" className="hover:text-sky-400">Skills</Link>
          <Link href="/projects" className="hover:text-sky-400">Projects</Link>
          <Link href="/contact" className="hover:text-sky-400">Contact</Link>
        </div>

      </div>
    </nav>
  );
}
