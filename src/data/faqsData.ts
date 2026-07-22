export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQS_DATA: FAQItem[] = [
  {
    question: "What are the opening hours of Guddu Medical Hall?",
    answer: "Guddu Medical Hall in Belhari, Gaya is open every day (Monday to Sunday) from 7:00 AM to 10:00 PM. Emergency medical assistance and local WhatsApp ordering are available.",
    category: "Store Hours"
  },
  {
    question: "Can I order medicines on WhatsApp for home pickup or local delivery?",
    answer: "Yes! You can easily place your order on WhatsApp at +91 9572423464 by sending your medicine list or a clear photo of your doctor's prescription. We will prepare your package promptly.",
    category: "Ordering"
  },
  {
    question: "How do I verify if a medicine is in stock?",
    answer: "You can use our online Medicine Stock Checker on this website or directly search for your required medicine name and brand. Alternatively, message us on WhatsApp for instant stock updates.",
    category: "Stock Availability"
  },
  {
    question: "Are all medicines guaranteed genuine?",
    answer: "Absolutely. Guddu Medical Hall procures medicines directly from licensed pharmaceutical companies and authorized distributors (Cipla, Sun Pharma, Mankind, Alkem, etc.). We maintain proper cold-chain temperature control.",
    category: "Authenticity"
  },
  {
    question: "Do you supply surgical items and health monitoring devices?",
    answer: "Yes, we maintain a complete stock of surgical dressings, cotton rolls, gloves, digital BP monitors, glucose meters, pulse oximeters, and nebulizers with warranty support.",
    category: "Products"
  },
  {
    question: "Where is Guddu Medical Hall located in Gaya?",
    answer: "Our store is conveniently located at Guddu Medical Belhari Belajang, Gaya, Bihar 804403. You can click 'Get Directions' on our website for instant Google Maps navigation.",
    category: "Location"
  }
];
