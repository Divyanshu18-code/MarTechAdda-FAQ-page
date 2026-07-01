import { LogOut, Menu, User, Sparkles } from "lucide-react";

interface NavbarProps {
  onTriggerModal: (type: "contact" | "join" | "login" | "get-started") => void;
  loggedInEmail: string | null;
  onLogout: () => void;
}

export default function Navbar({ onTriggerModal, loggedInEmail, onLogout }: NavbarProps) {
  return (
    <nav 
      style={{ backgroundColor: '#fbfaf883' }} 
      className="fixed top-0 w-full z-40 backdrop-blur-xl border-b border-slate-200/40 shadow-sm h-[72px]"
    >
      <div className="max-w-[1512px] mx-auto px-6 md:px-10 flex justify-between items-center h-full">
        
        {/* Brand Logo with Overlapping rings (from image) */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-all select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg 
            style={{ width: "36px", height: "36px" }} 
            className="shrink-0" 
            viewBox="0 0 360 240" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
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
          <span 
            style={{ 
              width: "125.7px", 
              height: "30px", 
              fontSize: "20px", 
              fontFamily: '"Switzer", "Switzer placeholder", sans-serif',
              lineHeight: "30px"
            }} 
            className="font-extrabold text-slate-950 tracking-tight"
          >
            MarTechAdda
          </span>
        </div>

        {/* Desktop Navigation Links from Target Image */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: "#4c4c4c", fontSize: "15px", fontFamily: '"Inter", sans-serif' }}
            className="font-medium hover:text-slate-900 transition-colors"
          >
            Marketing Services
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: "#4c4c4c", fontSize: "15px", fontFamily: '"Inter", sans-serif' }}
            className="font-medium hover:text-slate-900 transition-colors"
          >
            How It Works
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: "#4c4c4c", fontSize: "15px", fontFamily: '"Inter", sans-serif' }}
            className="font-semibold border-b-2 border-slate-900 pb-1"
          >
            Resources
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ color: "#4c4c4c", fontSize: "15px", fontFamily: '"Inter", sans-serif' }}
            className="font-medium hover:text-slate-900 transition-colors"
          >
            For Experts
          </a>
        </div>

        {/* Action CTAs / User Auth Area as in target image */}
        <div className="flex items-center gap-4">
          {loggedInEmail ? (
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-full pl-3 pr-1 py-1">
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline max-w-[120px] truncate">
                {loggedInEmail}
              </span>
              <div className="h-8 w-8 rounded-full bg-slate-950 text-white flex items-center justify-center font-bold text-xs">
                {loggedInEmail.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={onLogout}
                title="Log Out"
                className="p-1.5 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                id="navbar-login-btn"
                onClick={() => onTriggerModal("login")}
                style={{ color: "#4c4c4c", fontSize: "15px", fontFamily: '"Inter", sans-serif' }}
                className="font-semibold hover:text-slate-900 transition-all cursor-pointer px-3 py-1.5"
              >
                Login
              </button>
            </>
          )}

          {/* Mobile menu trigger */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-slate-50 text-slate-600 cursor-pointer"
            onClick={() => onTriggerModal("login")}
            title="Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
