import { LogOut, Menu, User, Sparkles } from "lucide-react";

interface NavbarProps {
  onTriggerModal: (type: "contact" | "join" | "login" | "get-started") => void;
  loggedInEmail: string | null;
  onLogout: () => void;
}

export default function Navbar({ onTriggerModal, loggedInEmail, onLogout }: NavbarProps) {
  return (
    <nav 
      className="fixed top-0 w-full z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/50 shadow-xs h-[72px]"
    >
      <div className="max-w-[1512px] mx-auto px-6 md:px-10 flex justify-between items-center h-full">
        
        {/* Brand Logo with Overlapping rings (from image) */}
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity select-none"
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
          <span className="font-display text-xl font-bold text-on-surface tracking-tight leading-none">
            MarTechAdda
          </span>
        </div>

        {/* Desktop Navigation Links from Target Image */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-nav text-on-surface-variant hover:text-primary transition-colors py-2"
          >
            Marketing Services
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-nav text-on-surface-variant hover:text-primary transition-colors py-2"
          >
            How It Works
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-nav-active text-primary border-b-2 border-primary pb-1.5 pt-0.5"
          >
            Resources
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-nav text-on-surface-variant hover:text-primary transition-colors py-2"
          >
            For Experts
          </a>
        </div>

        {/* Action CTAs / User Auth Area as in target image */}
        <div className="flex items-center gap-3">
          {loggedInEmail ? (
            <div className="flex items-center gap-2 bg-hover-bg border border-outline-variant/80 rounded-full pl-3 pr-1 py-1">
              <span className="text-body-sm font-medium text-on-surface-variant hidden sm:inline max-w-[120px] truncate">
                {loggedInEmail}
              </span>
              <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-xs leading-none">
                {loggedInEmail.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={onLogout}
                title="Log Out"
                className="p-1.5 rounded-full hover:bg-red-50 text-on-surface-variant hover:text-red-500 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <button
                id="navbar-login-btn"
                onClick={() => onTriggerModal("login")}
                className="text-nav-active text-on-surface-variant hover:text-primary transition-all cursor-pointer px-4 py-2 rounded-xl hover:bg-hover-bg"
              >
                Login
              </button>
            </>
          )}

          {/* Mobile menu trigger */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-hover-bg text-on-surface-variant cursor-pointer transition-colors"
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
