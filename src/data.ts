import { FAQCategory } from "./types";

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "about",
    name: "About MarTechAdda",
    iconName: "info",
    items: [
      {
        id: "about-1",
        categoryId: "about",
        question: "What is MarTechAdda?",
        answer: "MarTechAdda is a premium ecosystem designed specifically for marketing technology professionals. We combine a community platform, a project management suite, and a specialized marketplace to help enterprises streamline their marketing operations through better technology integration."
      },
      {
        id: "about-2",
        categoryId: "about",
        question: "How does the platform ensure data security?",
        answer: "We employ SOC2 Type II compliant infrastructure and end-to-end encryption for all sensitive data. Our security protocols include regular third-party audits, role-based access control, and real-time threat monitoring to protect your enterprise assets."
      },
      {
        id: "about-3",
        categoryId: "about",
        question: "Can I integrate my existing CRM?",
        answer: "Yes, we offer native integrations with Salesforce, HubSpot, and Microsoft Dynamics. For custom solutions, our robust REST API allows you to connect any legacy system seamlessly with your MarTechAdda dashboard."
      },
      {
        id: "about-4",
        categoryId: "about",
        question: "Is there a mobile app available?",
        answer: "Absolutely. Our mobile applications for iOS and Android provide full access to project tracking, community discussions, and approval workflows, ensuring you stay productive on the go."
      },
      {
        id: "about-5",
        categoryId: "about",
        question: "What kind of support plans do you offer?",
        answer: "We offer three tiers of support: Standard (Email, 24h response), Priority (Chat & Email, 4h response), and Enterprise (Dedicated success manager, 24/7 phone support)."
      }
    ]
  },
  {
    id: "hiring",
    name: "Discussions & Hiring",
    iconName: "users",
    items: [
      {
        id: "hiring-1",
        categoryId: "hiring",
        question: "How do I post a job opening?",
        answer: "Navigate to the 'Talent Hub' from your dashboard and click 'Create Listing'. You'll be prompted to fill in the role details, tech stack requirements, and budget ranges."
      },
      {
        id: "hiring-2",
        categoryId: "hiring",
        question: "Can experts pay to appear on top?",
        answer: "No, search rankings and directory features are entirely merit-based and determined by verified platform ratings, work history milestones, and domain certifications. There are no paid promotions to artificially boost search rankings."
      },
      {
        id: "hiring-3",
        categoryId: "hiring",
        question: "How are experts verified on the platform?",
        answer: "Our internal vetting team conducts multi-stage reviews of every technical specialist—including certifications, reference check calls, and technical project portfolio screening—before granting 'Expert' badge credentials."
      },
      {
        id: "hiring-4",
        categoryId: "hiring",
        question: "Can I set up private discussion groups?",
        answer: "Yes, Enterprise and Agency plan users can create private channels for internal collaboration, candidate evaluation, or project-specific technical deep dives."
      }
    ]
  },
  {
    id: "milestones",
    name: "Milestones & Approvals",
    iconName: "check-square",
    items: [
      {
        id: "milestones-1",
        categoryId: "milestones",
        question: "How do project milestones work?",
        answer: "Milestones split project deliverables into manageable phases. Each milestone has specific criteria, a deadline, and a budgeted payment. When a milestone is submitted, the client has 72 hours to review and approve."
      },
      {
        id: "milestones-2",
        categoryId: "milestones",
        question: "Can I request a revision on a completed milestone?",
        answer: "Yes. If a deliverable doesn't meet the agreed-upon specifications, clients can click 'Request Revision' and provide constructive feedback. This pauses the automatic approval timer."
      },
      {
        id: "milestones-3",
        categoryId: "milestones",
        question: "What happens if a project goes off-track?",
        answer: "If a milestone deadline is missed or specifications diverge, we provide structured dispute mediation. Specialists can also request milestone extensions, or funds can be returned to escrow securely depending on review."
      },
      {
        id: "milestones-4",
        categoryId: "milestones",
        question: "How do automatic approval timers work?",
        answer: "To ensure specialists are paid timely, submitted milestones feature a 72-hour auto-approval timer. If the client takes no action (approval or revision request) within 72 hours, the system automatically approves it."
      }
    ]
  },
  {
    id: "payments",
    name: "Fees & Payments",
    iconName: "credit-card",
    items: [
      {
        id: "payments-1",
        categoryId: "payments",
        question: "What are the platform transaction fees?",
        answer: "Standard platform fees are 5% for clients and 10% for specialists. Enterprise plans enjoy reduced transactional rates down to 2.5% based on quarterly volume milestones."
      },
      {
        id: "payments-2",
        categoryId: "payments",
        question: "Why does MarTechAdda collect a deposit?",
        answer: "We collect fully funded active milestone deposits in secure escrow to guarantee to experts that their effort is guaranteed compensation upon delivering requested project specifications."
      },
      {
        id: "payments-3",
        categoryId: "payments",
        question: "What payment methods are supported?",
        answer: "We support major credit cards (Visa, MasterCard, Amex), ACH/direct bank transfers, wire transfers for large amounts, and multi-currency payments via Stripe integration."
      }
    ]
  }
];
