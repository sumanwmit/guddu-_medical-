import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  ogImage?: string;
  schemaType?: "LocalBusiness" | "MedicalClinic" | "Pharmacy";
  faqSchemaItems?: { question: string; answer: string }[];
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = "Guddu Medical Hall, Pharmacy in Belhari Gaya, Medical Store Belajang Gaya, Genuine Medicines Gaya, Allopathic Medicine Store, Prescription Drugs Belhari, WhatsApp Medicine Order Gaya",
  path = "",
  ogImage = "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=1200",
  faqSchemaItems
}) => {
  const domain = "https://guddumedicalhall.com";
  const canonicalUrl = `${domain}${path}`;

  useEffect(() => {
    // Document Title
    document.title = `${title} | Guddu Medical Hall - Belhari, Gaya`;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Open Graph
    const setOgMeta = (property: string, content: string) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (!ogTag) {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', property);
        document.head.appendChild(ogTag);
      }
      ogTag.setAttribute('content', content);
    };

    setOgMeta('og:title', title);
    setOgMeta('og:description', description);
    setOgMeta('og:url', canonicalUrl);
    setOgMeta('og:type', 'website');
    setOgMeta('og:image', ogImage);
    setOgMeta('og:site_name', 'Guddu Medical Hall');

    // JSON-LD LocalBusiness Schema
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": "Guddu Medical Hall",
      "image": ogImage,
      "description": "Your Trusted Medical Store for Genuine Medicines, Healthcare & Surgical Supplies in Belhari Belajang, Gaya, Bihar 804403.",
      "telephone": "+919572423464",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Guddu Medical Belhari Belajang",
        "addressLocality": "Gaya",
        "addressRegion": "Bihar",
        "postalCode": "804403",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 24.7955,
        "longitude": 85.0002
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "07:00",
          "closes": "22:00"
        }
      ],
      "priceRange": "₹",
      "paymentAccepted": "Cash, UPI, Google Pay, PhonePe, Paytm",
      "currenciesAccepted": "INR"
    };

    let schemaScript = document.getElementById('local-schema');
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'local-schema';
      schemaScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(localBusinessSchema);

    // FAQ Schema if provided
    if (faqSchemaItems && faqSchemaItems.length > 0) {
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqSchemaItems.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      };

      let faqScript = document.getElementById('faq-schema');
      if (!faqScript) {
        faqScript = document.createElement('script');
        faqScript.id = 'faq-schema';
        faqScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(faqScript);
      }
      faqScript.textContent = JSON.stringify(faqSchema);
    }

  }, [title, description, keywords, canonicalUrl, ogImage, faqSchemaItems]);

  return null;
};
