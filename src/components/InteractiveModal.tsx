import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Mail, Group, ShieldCheck, CheckCircle2, User, Key, Building2, Send, Sparkles } from "lucide-react";

interface InteractiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "contact" | "join" | "login" | "get-started";
  onAuthSuccess?: (email: string) => void;
}

export default function InteractiveModal({
  isOpen,
  onClose,
  type,
  onAuthSuccess,
}: InteractiveModalProps) {
  // Contact Form State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTopic, setContactTopic] = useState("general");
  const [contactMessage, setContactMessage] = useState("");

  // Join Community State
  const [joinName, setJoinName] = useState("");
  const [joinEmail, setJoinEmail] = useState("");
  const [joinRole, setJoinRole] = useState("specialist");
  const [joinInterest, setJoinInterest] = useState("CRM & Integration");

  // Auth State
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authCompany, setAuthCompany] = useState("");
  const [authPlan, setAuthPlan] = useState("standard");

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    // Validation
    if (type === "contact" && (!contactName || !contactEmail || !contactMessage)) {
      setErrorMessage("Please fill out all required fields.");
      setIsSubmitting(false);
      return;
    }
    if (type === "join" && (!joinName || !joinEmail)) {
      setErrorMessage("Please fill out all required fields.");
      setIsSubmitting(false);
      return;
    }
    if (type === "login" && (!authEmail || !authPassword)) {
      setErrorMessage("Please enter both email and password.");
      setIsSubmitting(false);
      return;
    }
    if (type === "get-started" && (!authName || !authEmail || !authCompany)) {
      setErrorMessage("Please fill out all required fields.");
      setIsSubmitting(false);
      return;
    }

    // Simulate Network Request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (type === "login" && onAuthSuccess) {
        onAuthSuccess(authEmail);
      } else if (type === "get-started" && onAuthSuccess) {
        onAuthSuccess(authEmail);
      }
    }, 1200);
  };

  const handleReset = () => {
    setContactName("");
    setContactEmail("");
    setContactTopic("general");
    setContactMessage("");
    setJoinName("");
    setJoinEmail("");
    setJoinRole("specialist");
    setJoinInterest("CRM & Integration");
    setAuthEmail("");
    setAuthPassword("");
    setAuthName("");
    setAuthCompany("");
    setAuthPlan("standard");
    setIsSuccess(false);
    setErrorMessage("");
  };

  const handleClose = () => {
    onClose();
    // Reset state on close after a small delay to prevent flickering
    setTimeout(handleReset, 300);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          id="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-[#0b1c30]/50 backdrop-blur-sm"
        />

        {/* Modal body */}
        <motion.div
          id="modal-content"
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-surface shadow-2xl border border-outline-variant"
        >
          {/* Header Accent Bar */}
          <div className="h-1.5 w-full bg-primary" />

          {/* Close button */}
          <button
            id="close-modal-btn"
            onClick={handleClose}
            className="absolute top-4 right-4 text-on-surface-variant/60 hover:text-on-surface p-1.5 rounded-full hover:bg-hover-bg transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Content panel */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form-view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Modal Headings based on type */}
                  {type === "contact" && (
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                        <Mail className="h-3 w-3" /> Support Desk
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface">Contact Support</h3>
                      <p className="text-sm text-on-surface-variant mt-1">
                        Send a message to our support staff. We typically reply in under 4 hours.
                      </p>
                    </div>
                  )}

                  {type === "join" && (
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                        <Group className="h-3 w-3" /> Community Network
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface">Join the MarTech Community</h3>
                      <p className="text-sm text-on-surface-variant mt-1">
                        Connect with 12,000+ marketing technology specialists and industry leaders.
                      </p>
                    </div>
                  )}

                  {type === "login" && (
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                        <ShieldCheck className="h-3 w-3" /> Secure Access
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface">Welcome Back</h3>
                      <p className="text-sm text-on-surface-variant mt-1">
                        Log in to access your customized workspaces and dashboards.
                      </p>
                    </div>
                  )}

                  {type === "get-started" && (
                    <div className="mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                        <Sparkles className="h-3 w-3" /> Onboarding
                      </div>
                      <h3 className="text-2xl font-bold text-on-surface">Get Started with MarTechAdda</h3>
                      <p className="text-sm text-on-surface-variant mt-1">
                        Unlock modern project workspaces, tools, and escrow security systems.
                      </p>
                    </div>
                  )}

                  {errorMessage && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-600">
                      {errorMessage}
                    </div>
                  )}

                  {/* Forms implementation */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {type === "contact" && (
                      <>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Your Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Alex Mercer"
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Inquiry Topic
                          </label>
                          <select
                            value={contactTopic}
                            onChange={(e) => setContactTopic(e.target.value)}
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none bg-surface text-on-surface transition-all cursor-pointer"
                          >
                            <option value="general">General Platform Inquiry</option>
                            <option value="billing">Fees & Transaction Billing</option>
                            <option value="talent">Talent Hub & Job Postings</option>
                            <option value="technical">API & Technical Integration</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Your Message <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            placeholder="Write your details or questions here..."
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full mt-2 py-2.5 px-4 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                        >
                          <Send className="h-4 w-4" />
                          {isSubmitting ? "Sending Ticket..." : "Submit Inquiry"}
                        </button>
                      </>
                    )}

                    {type === "join" && (
                      <>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={joinName}
                            onChange={(e) => setJoinName(e.target.value)}
                            placeholder="Sarah Jenkins"
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={joinEmail}
                            onChange={(e) => setJoinEmail(e.target.value)}
                            placeholder="sarah@agency.io"
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                              Your Profile Role
                            </label>
                            <select
                              value={joinRole}
                              onChange={(e) => setJoinRole(e.target.value)}
                              className="w-full px-3 py-2 border border-outline-variant rounded-xl text-xs font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none bg-surface text-on-surface transition-all cursor-pointer"
                            >
                              <option value="specialist">MarTech Specialist</option>
                              <option value="client">Client / Employer</option>
                              <option value="enterprise">Enterprise Manager</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                              Core Interest
                            </label>
                            <select
                              value={joinInterest}
                              onChange={(e) => setJoinInterest(e.target.value)}
                              className="w-full px-3 py-2 border border-outline-variant rounded-xl text-xs font-medium focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none bg-surface text-on-surface transition-all cursor-pointer"
                            >
                              <option value="CRM & Integration">CRM & Integration</option>
                              <option value="Marketing Automation">Automation</option>
                              <option value="Data & Analytics">Analytics & AI</option>
                              <option value="Freelancing & Projects">Hiring & Gigs</option>
                            </select>
                          </div>
                        </div>

                        <div className="p-3 bg-hover-bg rounded-xl border border-outline-variant/60 flex items-start gap-2 text-xs text-on-surface-variant">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>By joining, you will instantly receive exclusive weekly platform case studies and direct community job digests.</span>
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full mt-2 py-2.5 px-4 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                        >
                          <Group className="h-4 w-4" />
                          {isSubmitting ? "Connecting Server..." : "Submit Community Invite"}
                        </button>
                      </>
                    )}

                    {type === "login" && (
                      <>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/60">
                              <User className="h-4 w-4" />
                            </span>
                            <input
                              type="email"
                              required
                              value={authEmail}
                              onChange={(e) => setAuthEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full pl-9 pr-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Password <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/60">
                              <Key className="h-4 w-4" />
                            </span>
                            <input
                              type="password"
                              required
                              value={authPassword}
                              onChange={(e) => setAuthPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full pl-9 pr-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                            />
                          </div>
                        </div>

                        <div className="flex justify-between items-center text-xs">
                          <label className="flex items-center gap-1.5 text-on-surface-variant cursor-pointer select-none">
                            <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary/20" defaultChecked />
                            Keep me logged in
                          </label>
                          <a href="#" className="text-primary hover:text-primary-hover hover:underline font-semibold" onClick={(e) => e.preventDefault()}>
                            Forgot password?
                          </a>
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-2.5 px-4 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                          >
                            <ShieldCheck className="h-4 w-4" />
                            {isSubmitting ? "Authenticating..." : "Log In to Dashboard"}
                          </button>
                        </div>
                      </>
                    )}

                    {type === "get-started" && (
                      <>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                              Your Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={authName}
                              onChange={(e) => setAuthName(e.target.value)}
                              placeholder="David Miller"
                              className="w-full px-3 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                              Company Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <span className="absolute inset-y-0 left-2.5 flex items-center text-on-surface-variant/60">
                                <Building2 className="h-3.5 w-3.5" />
                              </span>
                              <input
                                type="text"
                                required
                                value={authCompany}
                                onChange={(e) => setAuthCompany(e.target.value)}
                                placeholder="Stripe Inc"
                                className="w-full pl-8 pr-3 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Work Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                            placeholder="david.m@stripe.com"
                            className="w-full px-3.5 py-2 border border-outline-variant rounded-xl text-sm focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-surface text-on-surface placeholder:text-on-surface-variant/40"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                            Choose Workspace Plan
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            <label className={`border rounded-xl p-2.5 text-center cursor-pointer transition-all block ${authPlan === "standard" ? "border-primary bg-primary/5 text-primary shadow-xs" : "border-outline-variant text-on-surface-variant hover:bg-hover-bg"}`}>
                              <input type="radio" name="plan" value="standard" checked={authPlan === "standard"} onChange={() => setAuthPlan("standard")} className="sr-only" />
                              <span className="block font-bold text-xs">Standard</span>
                              <span className="block text-[10px] opacity-75">Free Tier</span>
                            </label>
                            <label className={`border rounded-xl p-2.5 text-center cursor-pointer transition-all block ${authPlan === "priority" ? "border-primary bg-primary/5 text-primary shadow-xs" : "border-outline-variant text-on-surface-variant hover:bg-hover-bg"}`}>
                              <input type="radio" name="plan" value="priority" checked={authPlan === "priority"} onChange={() => setAuthPlan("priority")} className="sr-only" />
                              <span className="block font-bold text-xs">Priority</span>
                              <span className="block text-[10px] opacity-75">4h SLA</span>
                            </label>
                            <label className={`border rounded-xl p-2.5 text-center cursor-pointer transition-all block ${authPlan === "enterprise" ? "border-primary bg-primary/5 text-primary shadow-xs" : "border-outline-variant text-on-surface-variant hover:bg-hover-bg"}`}>
                              <input type="radio" name="plan" value="enterprise" checked={authPlan === "enterprise"} onChange={() => setAuthPlan("enterprise")} className="sr-only" />
                              <span className="block font-bold text-xs">Enterprise</span>
                              <span className="block text-[10px] opacity-75">Dedicated</span>
                            </label>
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-2.5 px-4 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
                          >
                            <Sparkles className="h-4 w-4" />
                            {isSubmitting ? "Generating Workspace..." : "Create Account & Start"}
                          </button>
                        </div>
                      </>
                    )}
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-view"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.1 }}
                    className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 mb-6"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-on-surface mb-2">
                    {type === "contact" && "Inquiry Received!"}
                    {type === "join" && "Welcome to the Crew!"}
                    {type === "login" && "Access Granted!"}
                    {type === "get-started" && "Setup Completed!"}
                  </h3>

                  <p className="text-on-surface-variant text-sm max-w-sm mx-auto mb-8">
                    {type === "contact" &&
                      "We have successfully logged your ticket. A support specialist has been assigned and will reach out via email within 4 hours."}
                    {type === "join" &&
                      "You have joined the MarTechAdda Community directory. We sent an onboarding digest and a personal invite to the Discord workspace."}
                    {type === "login" &&
                      `Secure credentials accepted. Welcome back to your dashboard!`}
                    {type === "get-started" &&
                      `Welcome, ${authName}! Your workspace under the ${authPlan.toUpperCase()} plan for ${authCompany} is fully initialized.`}
                  </p>

                  <button
                    onClick={handleClose}
                    className="px-6 py-2 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-hover transition-all cursor-pointer shadow-sm"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
