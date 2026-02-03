import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-10 h-16 flex items-center justify-between">
        
        <Link to="/" className="text-lg font-extrabold tracking-tight">
          TechPath 🚀
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-300">
          <Link to="/roadmaps" className="hover:text-white">Roadmaps</Link>
          <Link to="/pricing" className="hover:text-white">Pricing</Link>
          <Link to="/get-started" className="btn-primary text-sm px-4 py-2">
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
