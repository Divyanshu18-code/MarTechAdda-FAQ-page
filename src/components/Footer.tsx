import { Globe, ShieldCheck, Heart, Info, HelpCircle } from "lucide-react";

interface FooterProps {
  onTriggerModal: (type: "contact" | "join" | "login" | "get-started") => void;
}

export default function Footer({ onTriggerModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 pt-16 pb-8 mt-24 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Left Column: Brand, Description, Social icons */}
          <div className="lg:col-span-5 space-y-5">
            {/* Logo with Overlapping circles */}
            <div className="flex items-center gap-2.5">
              <svg className="h-8 w-auto shrink-0" viewBox="0 0 360 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Heads / Dots */}
                <circle cx="110" cy="54" r="18" fill="#3CD49B" />
                <circle cx="250" cy="54" r="18" fill="#FF6F3F" />
                <circle cx="180" cy="44" r="22" fill="#44454E" />

                {/* Main Rings drawn in correct background layer order */}
                {/* Green Ring (Left) */}
                <circle cx="110" cy="140" r="50" stroke="#3CD49B" strokeWidth="16" fill="none" />
                
                {/* Orange Ring (Right) */}
                <circle cx="250" cy="140" r="50" stroke="#FF6F3F" strokeWidth="16" fill="none" />
                
                {/* Gray Ring (Middle) - sits over bottom half of left and right rings */}
                <circle cx="180" cy="155" r="50" stroke="#44454E" strokeWidth="16" fill="none" />

                {/* Interlocking Overlap Layers on top */}
                {/* Green top-right arc (sits on top of Gray at upper-left intersection) */}
                <path d="M 110 90 A 50 50 0 0 1 160 140" stroke="#3CD49B" strokeWidth="16" fill="none" />
                
                {/* Orange top-left arc (sits on top of Gray at upper-right intersection) */}
                <path d="M 200 140 A 50 50 0 0 1 250 90" stroke="#FF6F3F" strokeWidth="16" fill="none" />
              </svg>
              <span className="font-display text-xl font-bold text-white tracking-tight leading-none">MarTechAdda</span>
            </div>

            <p className="text-body-sm text-slate-400 max-w-sm">
              Neutral Marketing Discovery & Safe Engagement. Building trust between businesses and marketing expertise.
            </p>

            {/* Micro social/globe icons as in image */}
            <div className="flex gap-2 pt-2">
              <button className="w-8 h-8 rounded-full border border-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer" title="Language selection">
                <Globe className="h-4 w-4" />
              </button>
              <button className="w-8 h-8 rounded-full border border-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer" title="Security center">
                <ShieldCheck className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Columns: Nav columns as in image */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Column 1: Platform */}
            <div>
              <h4 className="text-overline text-slate-300 mb-4">Platform</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    Marketing Services
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    For Experts
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h4 className="text-overline text-slate-300 mb-4">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm font-semibold text-white hover:text-slate-200 transition-colors border-b border-white/80 pb-0.5 inline-block">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); onTriggerModal("contact"); }} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); onTriggerModal("contact"); }} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h4 className="text-overline text-slate-300 mb-4">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-body-sm text-slate-400 hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-body-sm text-slate-500">
          <div className="font-medium">
            © {currentYear} MarTechAdda. All rights reserved.
          </div>
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors font-medium">
              <Globe className="h-3.5 w-3.5" /> English (US)
            </span>
            <span className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors font-medium">
              <HelpCircle className="h-3.5 w-3.5" /> Global Platform
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
