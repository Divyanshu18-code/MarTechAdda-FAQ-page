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
    <div className="sticky top-28 bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant">
      {/* Sidebar Header */}
      <div className="px-1 pb-4 mb-4 border-b border-outline-variant">
        <h3 className="text-heading-sm text-on-surface font-semibold">Categories</h3>
        <p className="text-body-sm text-on-surface-variant mt-1.5">Browse FAQ by topic</p>
      </div>

      {/* Nav Link Items */}
      <nav className="space-y-1">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full text-left rounded-xl px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-primary text-white font-semibold shadow-sm translate-x-1"
                  : "text-on-surface-variant hover:bg-hover-bg hover:text-on-surface active:bg-outline-variant/40"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {getIcon(cat.iconName, `h-[18px] w-[18px] shrink-0 ${isActive ? "text-white" : "text-on-surface-variant/75"}`)}
                <span className={`text-body-sm truncate ${isActive ? "font-semibold" : "font-medium"}`}>{cat.name}</span>
              </div>
              <ChevronRight className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isActive ? "text-white/80 rotate-90" : "text-on-surface-variant/40"}`} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
