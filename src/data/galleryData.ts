export interface GalleryItem {
  id: string;
  title: string;
  category: "Store Front" | "Shelves" | "Equipment" | "Products" | "Interior";
  imageUrl: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Guddu Medical Hall - Store Front & Display",
    category: "Store Front",
    imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1200",
    description: "Modern, clean store front of Guddu Medical Hall located in Belhari Belajang, Gaya, Bihar."
  },
  {
    id: "gal-2",
    title: "Well-Organized Prescription Shelves",
    category: "Shelves",
    imageUrl: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=1200",
    description: "Systematically categorized medicine racks ensuring fast and accurate dispensing of prescriptions."
  },
  {
    id: "gal-3",
    title: "Certified Health Monitoring Equipment",
    category: "Equipment",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200",
    description: "Digital BP monitors, glucometers, pulse oximeters, and clinical diagnostic instruments."
  },
  {
    id: "gal-4",
    title: "Baby Care & Infant Nutrition Counter",
    category: "Products",
    imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=1200",
    description: "Pediatrician-trusted baby formulas, diaper packs, and infant skincare products."
  },
  {
    id: "gal-5",
    title: "Surgical Supplies & First Aid Counter",
    category: "Products",
    imageUrl: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=1200",
    description: "Sterile gauze, bandages, antiseptic solutions, cotton, surgical gloves, and emergency kits."
  },
  {
    id: "gal-6",
    title: "Pharmacist Consultation & Order Prep Area",
    category: "Interior",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1200",
    description: "Dedicated pharmacist consultation area for reviewing doctor prescriptions and patient guidelines."
  },
  {
    id: "gal-7",
    title: "Cold Chain Storage for Insulin & Vaccines",
    category: "Interior",
    imageUrl: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=1200",
    description: "Temperature-monitored refrigeration unit for delicate vaccines, insulins, and biologicals."
  },
  {
    id: "gal-8",
    title: "Daily Over-The-Counter Essentials",
    category: "Products",
    imageUrl: "https://images.unsplash.com/photo-1550572017-edf792890003?auto=format&fit=crop&q=80&w=1200",
    description: "High quality daily health supplements, multivitamin formulas, and pain relief essentials."
  }
];
