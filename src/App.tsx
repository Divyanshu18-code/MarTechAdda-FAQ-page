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
    <div className="min-h-screen bg-background text-on-surface font-sans selection:bg-primary/10 selection:text-primary">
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
            backgroundColor: "#ffffff",
            padding: "80px 40px",
          }}
          className="mx-auto rounded-[32px] shadow-sm border border-outline-variant/60 overflow-hidden"
        >
          {/* Hero Area */}
          <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center justify-center rounded-full border border-primary/20 shadow-xs mb-6 select-none bg-primary/5 px-4 py-1.5"
          >
            <p className="text-label-md text-primary tracking-wider">
              FAQ
            </p>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-display-xl text-on-surface mx-auto max-w-[960px] mb-8"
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
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant">
              <Search className="h-5 w-5 text-primary" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for articles, features, or workflows..."
              className="w-full h-14 pl-12 pr-24 bg-white border border-outline-variant rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-lg text-on-surface placeholder:text-on-surface-variant/60 placeholder:font-normal font-medium"
            />
            
            {/* Keyboard shortcut decoration */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center pointer-events-none">
              <kbd className="px-2 py-1 bg-background border border-outline-variant rounded-md text-[11px] font-semibold text-on-surface-variant flex items-center gap-1 shadow-xs tracking-wide leading-none">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </kbd>
            </div>
          </motion.div>


        </div>

        {/* Content Section Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-8">
          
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
            <div className="lg:hidden flex overflow-x-auto gap-2 pb-3 -mx-6 px-6 scrollbar-none scroll-smooth mb-6">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-body-sm transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-primary text-white font-semibold shadow-sm"
                        : "bg-white border border-outline-variant text-on-surface-variant font-medium hover:bg-hover-bg hover:border-outline-variant"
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
                  className="surface-panel p-12 text-center max-w-xl mx-auto border border-outline-variant shadow-md rounded-2xl bg-surface"
                >
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-accent/10 text-accent mb-8">
                    <HelpCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-heading-sm text-on-surface mb-3 font-semibold">No Matching FAQs Found</h3>
                  <p className="text-body-md text-on-surface-variant mb-8 max-w-sm mx-auto">
                    We couldn't find any articles matching <strong className="font-semibold text-on-surface">"{searchQuery}"</strong>. Try checking spelling, using simpler terms, or browsing categories.
                  </p>
                  <button
                    onClick={clearSearch}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-btn rounded-lg hover:bg-primary-hover active:scale-[0.98] transition-all shadow-sm cursor-pointer"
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
                padding: "32px",
              }}
              className="w-full border border-outline-variant rounded-3xl flex flex-col md:flex-row items-center md:items-center justify-between gap-8 shadow-sm hover:shadow-md transition-shadow duration-300 mx-auto overflow-hidden mt-8"
            >
              <div className="text-left max-w-2xl w-full">
                <h3 className="text-display-md text-on-surface">
                  Have Questions? We're Here to Help!
                </h3>
                <p className="text-body-md text-on-surface-variant mt-2">
                  Reach out to our expert support team for any additional guidance, customized features, or enterprise platform workflows.
                </p>
              </div>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  triggerModal("contact");
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white active:scale-[0.98] transition-all shrink-0 cursor-pointer shadow-sm min-w-[138px]"
              >
                <span className="text-btn text-white">
                  Contact Us
                </span>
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
            className="fixed bottom-6 right-6 p-3 bg-white text-primary rounded-full shadow-md border border-outline-variant hover:bg-hover-bg transition-all cursor-pointer z-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
            title="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
