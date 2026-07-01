import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Info, Users, CheckSquare, CreditCard, Sparkles } from "lucide-react";
import { FAQCategory, FAQItem } from "../types";

interface AccordionSectionProps {
  key?: string;
  category: FAQCategory;
  searchQuery: string;
}

export default function AccordionSection({ category, searchQuery }: AccordionSectionProps) {
  // Track open accordion item IDs
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (itemId: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  // Icon mapping for category title
  const getCategoryIcon = (name: string) => {
    const bgClass = "bg-primary/10 text-primary";
    const iconClass = "h-4 w-4";

    switch (name) {
      case "about":
        return (
          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}>
            <Info className={iconClass} />
          </span>
        );
      case "hiring":
        return (
          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}>
            <Users className={iconClass} />
          </span>
        );
      case "milestones":
        return (
          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}>
            <CheckSquare className={iconClass} />
          </span>
        );
      case "payments":
        return (
          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}>
            <CreditCard className={iconClass} />
          </span>
        );
      default:
        return (
          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}>
            <Info className={iconClass} />
          </span>
        );
    }
  };

  // Helper to highlight matching text
  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return <span>{text}</span>;

    const regex = new RegExp(`(${search.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);

    return (
      <span>
        {parts.map((part, index) =>
          regex.test(part) ? (
            <mark
              key={index}
              className="bg-accent/15 text-on-surface px-0.5 rounded font-semibold border-b border-accent/40"
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  // Filter items in this category that match the search
  const filteredItems = category.items.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query)
    );
  });

  if (filteredItems.length === 0) return null;

  return (
    <div id={category.id} className="scroll-mt-28">
      {/* Category Header */}
      <h2 className="text-heading-lg text-on-surface mb-6 flex items-center gap-3 font-bold">
        {getCategoryIcon(category.id)}
        <span>{category.name}</span>
      </h2>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isOpen = !!openIds[item.id];
          return (
            <div
              key={item.id}
              className={`bg-surface border rounded-2xl px-6 py-5 transition-all duration-200 ${
                isOpen
                  ? "border-primary/40 shadow-sm"
                  : "border-outline-variant hover:border-primary/30 hover:shadow-xs"
              }`}
            >
              {/* Question Clickable Area */}
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full text-left flex justify-between items-start gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 rounded-lg group -mx-1 px-1"
              >
                <h4 className="text-question text-on-surface group-hover:text-primary transition-colors pr-2">
                  {highlightText(item.question, searchQuery)}
                </h4>
                {/* Custom Elegant Plus to Minus Indicator */}
                <div className="relative w-5 h-5 flex items-center justify-center shrink-0 text-primary mt-1">
                  <span className={`absolute w-3.5 h-0.5 bg-primary rounded-full transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  <span className={`absolute w-0.5 h-3.5 bg-primary rounded-full transition-transform duration-300 ${isOpen ? "rotate-90 opacity-0" : ""}`} />
                </div>
              </button>

              {/* Answer Content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-answer text-on-surface-variant max-w-prose pt-1">
                      {highlightText(item.answer, searchQuery)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
