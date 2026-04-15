import { Link } from 'react-router';
import logo from '@/assets/logo/LogoLight.png';

export function Footer() {
  return (
    <footer className="relative bottom-0 left-0 w-full bg-slate-950 border-t border-slate-800  ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="space-y-3 max-w-sm">
            <Link
              to="/"
              className="ml-4 text-lg font-semibold tracking-tight flex items-center gap-1"
            >
              <img src={logo} alt="Logo" className="h-12" />
              <span className="text-gray-100 text-xl">Imagine</span>
              <span className="text-red-500 text-shadow text-2xl">Reels</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Create cinematic AI‑generated stories, scenes, images, and videos
              — all in a single seamless pipeline.
            </p>
            <p className="text-xs text-slate-500">
              Designed for creators, developers, and storytellers.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="text-slate-300 font-semibold">Product</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#features" className="hover:text-slate-200">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#demo" className="hover:text-slate-200">
                    Demo gallery
                  </a>
                </li>
                <li>
                  <a href="/pricing" className="hover:text-slate-200">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/roadmap" className="hover:text-slate-200">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-slate-300 font-semibold">Resources</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="/docs" className="hover:text-slate-200">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="/api" className="hover:text-slate-200">
                    API
                  </a>
                </li>
                <li>
                  <a href="/tutorials" className="hover:text-slate-200">
                    Tutorials
                  </a>
                </li>
                <li>
                  <a href="/examples" className="hover:text-slate-200">
                    Examples
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-slate-300 font-semibold">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="/about" className="hover:text-slate-200">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-slate-200">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-slate-200">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-slate-200">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} AIVideoX — All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-slate-400">
            <a href="/cookie-policy" className="hover:text-slate-200">
              Cookies
            </a>
            <a href="/security" className="hover:text-slate-200">
              Security
            </a>
            <a href="https://github.com" className="hover:text-slate-200">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
