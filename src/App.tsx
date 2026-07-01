import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Command, ArrowUp, RefreshCw, Sparkles, HelpCircle, MessagesSquare } from "lucide-react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AccordionSection from "./components/AccordionSection";
import Footer from "./components/Footer";
import InteractiveModal from "./components/InteractiveModal";

import { FAQ_CATEGORIES } from "./data";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("about");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"contact" | "join" | "login" | "get-started">("contact");

  // Ref for the search input
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Load user session from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("martech_user");
    if (savedUser) {
      setLoggedInUser(savedUser);
    }
  }, []);

  // Listen for Cmd+K or Ctrl+K key shortcut to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Show/Hide back-to-top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Spy Implementation
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -65% 0px", // Focus on the middle part of the viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe each category section
    FAQ_CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [searchQuery]); // Re-initialize spy if search query changes, as items could disappear/appear

  // Handle active category selection (scroll to element)
  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLoginSuccess = (email: string) => {
    setLoggedInUser(email);
    localStorage.setItem("martech_user", email);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem("martech_user");
  };

  const triggerModal = (type: "contact" | "join" | "login" | "get-started") => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const clearSearch = () => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  // Calculate total matching FAQs across all categories
  const query = searchQuery.toLowerCase().trim();
  const totalMatches = FAQ_CATEGORIES.reduce((acc, cat) => {
    const matches = cat.items.filter(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    );
    return acc + matches.length;
  }, 0);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 font-sans selection:bg-slate-900/10 selection:text-slate-900">
      {/* Top Navbar */}
      <Navbar
        onTriggerModal={triggerModal}
        loggedInEmail={loggedInUser}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main className="pt-28 pb-12 px-4">
        {/* Main FAQ Section with exact user-requested specifications */}
        <section
          id="faq"
          style={{
            maxWidth: "1512px",
            minHeight: "987.91px",
            backgroundColor: "#f1f0ee",
            padding: "100px 40px",
          }}
          className="mx-auto rounded-[32px] shadow-sm overflow-hidden"
        >
          {/* Hero Area */}
          <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              width: "57.63px",
              height: "40px",
              backgroundColor: "#ffffff",
              padding: "8px 10px",
            }}
            className="inline-flex items-center justify-center rounded-full border border-slate-200/60 shadow-sm mb-6 select-none"
          >
            <p
              style={{
                width: "37.63px",
                height: "24px",
                color: "#111111",
                fontSize: "16px",
                fontFamily: '"Inter Display", "Inter Display placeholder", sans-serif',
                fontWeight: "500",
                lineHeight: "24px",
                textAlign: "center",
              }}
            >
              FAQ
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{
              maxWidth: "960px",
              minHeight: "68.41px",
              color: "#111111",
              fontSize: "52px",
              fontFamily: '"Switzer", "Switzer placeholder", sans-serif',
              fontWeight: "700",
              lineHeight: "1.2",
            }}
            className="mx-auto tracking-tight mb-8"
          >
            Frequently Asked Questions
          </motion.h2>

          {/* Interactive Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for articles, features, or workflows..."
              className="w-full pl-14 pr-24 py-4.5 bg-white border border-outline-variant/50 rounded-2xl shadow-md focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-base text-on-surface placeholder:text-slate-400 font-medium"
            />
            
            {/* Keyboard shortcut decoration */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1.5 pointer-events-none">
              <kbd className="px-1.5 py-1 bg-slate-50 border border-slate-200/60 rounded text-[10px] font-bold text-slate-400 flex items-center gap-0.5 shadow-sm">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </kbd>
            </div>
          </motion.div>


        </div>

        {/* Content Section Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">
          
          {/* Left Rail: Sidebar */}
          <aside className="lg:col-span-3">
            <div className="hidden lg:block sticky top-28">
              <Sidebar
                categories={FAQ_CATEGORIES}
                activeCategoryId={activeCategory}
                onSelectCategory={handleSelectCategory}
              />
            </div>

            {/* Mobile Category Horizontal Scrolling View */}
            <div className="lg:hidden flex overflow-x-auto gap-2 pb-4 -mx-6 px-6 scrollbar-none scroll-smooth">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-white shadow-md shadow-slate-900/15"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Rail: Accordions */}
          <section className="lg:col-span-9 space-y-16">
            <AnimatePresence mode="wait">
              {totalMatches > 0 ? (
                <motion.div
                  key="results-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-16"
                >
                  {FAQ_CATEGORIES.map((cat) => (
                    <AccordionSection
                      key={cat.id}
                      category={cat}
                      searchQuery={searchQuery}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="no-results"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-white rounded-3xl p-12 text-center border border-outline-variant/30 shadow-md max-w-xl mx-auto"
                >
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-amber-50 text-amber-500 mb-6">
                    <HelpCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No Matching FAQs Found</h3>
                  <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                    We couldn't find any articles matching <strong className="text-slate-800">"{searchQuery}"</strong>. Try checking spelling, using simpler terms, or browsing categories.
                  </p>
                  <button
                    onClick={clearSearch}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-950 text-white font-semibold text-sm rounded-xl hover:bg-slate-800 active:scale-95 transition-all shadow-sm"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Reset Search Filter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom CTA Banner (Exact user-requested specifications) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              style={{
                maxWidth: "1200px",
                minHeight: "125.5px",
                backgroundColor: "#ffffff",
                padding: "30px",
              }}
              className="w-full border border-slate-200/80 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-slate-100/40 mx-auto overflow-hidden"
            >
              <div className="text-left max-w-2xl">
                <h3 style={{ fontFamily: '"Switzer", sans-serif' }} className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Have Questions? We're Here to Help!
                </h3>
                <p style={{ fontFamily: '"Inter", sans-serif' }} className="text-slate-500 text-sm leading-relaxed mt-1">
                  Reach out to our expert support team for any additional guidance, customized features, or enterprise platform workflows.
                </p>
              </div>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  triggerModal("contact");
                }}
                style={{
                  width: "138.19px",
                  height: "55px",
                  backgroundColor: "#111111",
                  padding: "14px 24px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="hover:bg-slate-800 transition-all shrink-0 cursor-pointer shadow-sm"
              >
                <p
                  style={{
                    width: "90.19px",
                    height: "27px",
                    color: "#ffffff",
                    fontSize: "16px",
                    fontFamily: '"Inter Display", "Inter Display placeholder", sans-serif',
                    lineHeight: "27px",
                    textAlign: "center",
                    fontWeight: "600",
                  }}
                >
                  Contact Us
                </p>
              </a>
            </motion.div>
          </section>
        </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onTriggerModal={triggerModal} />

      {/* Dynamic Interaction Modals */}
      <InteractiveModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type={modalType}
        onAuthSuccess={handleLoginSuccess}
      />

      {/* Floating scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 bg-white text-primary rounded-full shadow-lg border border-outline-variant/30 hover:bg-slate-50 transition-all cursor-pointer z-40 focus:outline-none"
            title="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
