export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
}

export interface FAQCategory {
  id: string;
  name: string;
  iconName: string; // Used to look up Lucide icons dynamically
  items: FAQItem[];
}

export interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface CommunitySignup {
  name: string;
  email: string;
  role: string;
  interest: string;
}
