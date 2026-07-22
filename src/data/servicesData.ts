export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  highlights: string[];
  ctaText: string;
  popularItems: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "prescription-medicines",
    title: "Prescription Medicines",
    category: "Pharmacy Services",
    shortDesc: "100% genuine allopathic, cardiac, diabetic, and specialty prescription drugs.",
    fullDesc: "We stock authentic and fresh prescription drugs directly sourced from licensed pharmaceutical distributors like Cipla, Mankind, Sun Pharma, and Alkem. Our experienced pharmacist ensures accurate dispensing and clear usage instructions.",
    iconName: "Pill",
    highlights: [
      "100% Authentic Brand Guarantee",
      "Fresh Stock with Long Expiry Dates",
      "Cold Storage Maintenance for Insulin & Vaccines",
      "Pharmacist Consultation Available"
    ],
    ctaText: "Upload Prescription on WhatsApp",
    popularItems: ["Azee 500", "Pan 40", "Moxikind CV 625", "Glycomet 500", "Telma 40"]
  },
  {
    id: "otc-first-aid",
    title: "OTC Medicines & First Aid",
    category: "Everyday Healthcare",
    shortDesc: "Instant remedies for fever, pain, digestive trouble, colds, and minor injuries.",
    fullDesc: "Fast access to over-the-counter pain relievers, antacids, ORS hydration sachets, cough syrups, antiseptic liquids, and complete home first-aid kits for emergency care.",
    iconName: "ShieldAlert",
    highlights: [
      "No Prescription Needed for OTC Care",
      "Complete First Aid Kits for Home & Vehicle",
      "Immediate Relief for Cough, Cold & Fever",
      "Affordable Generic & Branded Options"
    ],
    ctaText: "Order OTC Essentials",
    popularItems: ["Dolo 650", "Combiflam", "Betadine", "Volini Spray", "Electral ORS"]
  },
  {
    id: "health-devices",
    title: "Health Devices & Monitors",
    category: "Medical Technology",
    shortDesc: "Certified Blood Pressure Monitors, Glucometers, Thermometers & Oximeters.",
    fullDesc: "Accurate health monitoring instruments from trusted global brands like Omron, Accu-Chek, and Dr. Trust. Includes demo guidance and battery setup at our store.",
    iconName: "Activity",
    highlights: [
      "Certified Digital Accuracy",
      "Official Warranty Support",
      "In-Store Testing & Free Demos",
      "Replacement Test Strips Always Available"
    ],
    ctaText: "Inquire Device Stock",
    popularItems: ["Omron BP Monitor", "Accu-Chek Glucometer", "Digital Thermometer", "Pulse Oximeter"]
  },
  {
    id: "surgical-supplies",
    title: "Surgical Supplies & Dressings",
    category: "Clinical & Home Care",
    shortDesc: "Hospital-grade bandages, cotton rolls, gauze, gloves, syringes, and wound care.",
    fullDesc: "Complete line of sterile surgical supplies for post-surgery home recovery, wound care dressings, disposable gloves, IV sets, and mobility accessories.",
    iconName: "Cross",
    highlights: [
      "Sterile Packaging Maintained",
      "Suitable for Home Nursing & Clinics",
      "Crepe Bandages & Orthopedic Supports",
      "Bulk Discount for Local Healthcare Workers"
    ],
    ctaText: "Request Surgical Items",
    popularItems: ["Sterile Cotton", "Betadine Dressing", "Crepe Bandages", "N95 Masks", "Surgical Gloves"]
  },
  {
    id: "baby-maternity",
    title: "Baby Care & Maternity Essentials",
    category: "Mother & Child Care",
    shortDesc: "Infant milk formulas, baby diapers, gentle skin care, and nursing supplies.",
    fullDesc: "Trusted, pediatrician-recommended products for infants and new mothers. Diapers, Nestlé infant formula, Himalaya baby lotions, wipes, and feeding accessories.",
    iconName: "Baby",
    highlights: [
      "Pediatrician Recommended Brands",
      "Hypoallergenic Baby Skincare",
      "Fresh Batches of Infant Food",
      "Complete Newborn Care Packs"
    ],
    ctaText: "Order Baby Essentials",
    popularItems: ["Lactogen 1 & 2", "Pampers Diapers", "Himalaya Baby Care", "Calpol Infant Drops"]
  },
  {
    id: "supplements-nutrition",
    title: "Supplements & Health Drinks",
    category: "Wellness & Nutrition",
    shortDesc: "Multivitamins, protein powders, calcium boosters, and daily health drinks.",
    fullDesc: "Boost your immune system and stamina with premium multivitamin supplements, adult protein drinks like ProteinX and Pediasure, and joint health formulas.",
    iconName: "HeartPulse",
    highlights: [
      "Genuine FSSAI Certified Brands",
      "Multivitamins for Men, Women & Seniors",
      "Diabetes-Friendly Protein Drinks",
      "Immunity Boosters for Seasons Changes"
    ],
    ctaText: "Order Wellness Products",
    popularItems: ["Revital H", "Becosules Z", "ProteinX", "Pediasure", "Calcium D3"]
  }
];
