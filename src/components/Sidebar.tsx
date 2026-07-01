import { Info, Users, CheckSquare, CreditCard, ChevronRight } from "lucide-react";
import { FAQCategory } from "../types";

interface SidebarProps {
  categories: FAQCategory[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

export default function Sidebar({
  categories,
  activeCategoryId,
  onSelectCategory,
}: SidebarProps) {
  // Helper to render Lucide icons dynamically
  const getIcon = (name: string, className: string) => {
    switch (name) {
      case "info":
        return <Info className={className} />;
      case "users":
        return <Users className={className} />;
      case "check-square":
        return <CheckSquare className={className} />;
      case "credit-card":
        return <CreditCard className={className} />;
      default:
        return <Info className={className} />;
    }
  };

  return (
    <div className="sticky top-28 bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60">
      {/* Sidebar Header */}
      <div className="px-3 pb-4 mb-4 border-b border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Categories</h3>
        <p className="text-xs text-slate-500 font-medium mt-0.5">Browse FAQ by topic</p>
      </div>

      {/* Nav Link Items */}
      <nav className="space-y-1.5">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full text-left rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-slate-900 text-white font-bold shadow-md shadow-slate-950/10 translate-x-1"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200"
              }`}
            >
              <div className="flex items-center gap-3">
                {getIcon(cat.iconName, `h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-slate-500"}`)}
                <span className="text-sm font-semibold tracking-wide">{cat.name}</span>
              </div>
              <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${isActive ? "text-white rotate-90" : "text-slate-400 opacity-0 group-hover:opacity-100"}`} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
