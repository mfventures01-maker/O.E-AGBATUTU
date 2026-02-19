
import { Question, Article, ServiceDetail, PillarPage } from './types';

export const WHATSAPP_NUMBER = "2348060787896";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const COLORS = {
  NAVY: '#0B1C2D',
  GOLD: '#C8A951',
  WHITE: '#F7F5F2',
  CHARCOAL: '#2D2D2D',
};

export const SERVICES: ServiceDetail[] = [
  {
    id: 'litigation',
    slug: 'civil-litigation-asaba',
    title: 'Civil Litigation',
    icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
    description: 'Elite representation for high-value commercial disputes and civil matters exceeding ₦10M.',
    features: ['Strategic Case Planning', 'High-Stakes Advocacy', 'Appellate Practice', 'Alternative Dispute Resolution'],
    ctaText: 'Discuss Case'
  },
  {
    id: 'property',
    slug: 'property-lawyer-delta-state',
    title: 'Property Law & Brokerage',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    description: 'Integrating legal protection with real estate brokerage for secure property acquisition in Asaba.',
    features: ['Title Verification', 'Deed Preparation', 'Property Acquisition', 'C of O Processing'],
    ctaText: 'Secure Property'
  },
  {
    id: 'documents',
    slug: 'document-processing-asaba',
    title: 'Express Document Center',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    description: 'Accelerated legal documentation and regulatory filings with guaranteed timelines.',
    features: ['Business Registration', 'Regulatory Permits', 'IP Filing', 'Contract Review'],
    ctaText: 'Start Processing'
  }
];

export const PILLARS: PillarPage[] = [
  {
    id: 'property-pillar',
    slug: 'property-law-asaba-guide',
    title: 'Property Law in Asaba: The Complete Legal Guide',
    subtitle: 'Navigating Title Perfection, Land Use Acts, and Real Estate Transactions in Delta State.',
    content: 'The property market in Asaba is a high-stakes environment where legal precision is the only safeguard against multi-million Naira losses. Under the Delta State Land Use Act, property ownership remains conditional upon valid documentation and governor\'s consent...',
    faqs: [
      { q: 'What is a C of O?', a: 'A Certificate of Occupancy is the highest document of title in Nigeria.' },
      { q: 'How long does processing take?', a: 'With our express service, processing is significantly accelerated.' }
    ],
    relatedArticles: ['land-disputes-asaba', 'c-of-o-processing-delta']
  },
  {
    id: 'litigation-pillar',
    slug: 'civil-litigation-delta-state-strategy',
    title: 'Civil Litigation in Delta State: Strategic Representation',
    subtitle: 'High-Value Dispute Management for Corporations and High-Net-Worth Individuals.',
    content: 'Civil litigation at O.E. Agbatutu & Co is treated with the rigor of a military operation. We specialize in cases where the value at stake exceeds ₦10M, ensuring that courtroom advocacy is backed by airtight pre-trial strategy...',
    faqs: [
      { q: 'What qualifies as high-value?', a: 'Disputes exceeding ₦10,000,000.00 in total value.' },
      { q: 'Do you handle appeals?', a: 'Yes, we have a robust appellate practice for complex matters.' }
    ],
    relatedArticles: ['burden-of-proof-litigation', 'high-stakes-court-procedure']
  },
  {
    id: 'document-pillar',
    slug: 'document-processing-nigeria-compliance',
    title: 'Document & Certificate Processing in Nigeria',
    subtitle: 'Regulatory Compliance and Express Certification for Serious Business Entities.',
    content: 'Efficiency is the hallmark of professional legal service. Our document processing wing handles CAC registrations, trademark filings, and specialized regulatory permits with a focus on speed and accuracy...',
    faqs: [
      { q: 'Can you register a business in 48 hours?', a: 'Depending on the entity type, we provide express timelines for registration.' }
    ],
    relatedArticles: ['trademarking-your-brand', 'business-registration-asaba']
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'land-disputes-asaba',
    title: 'Navigating Land Disputes in Asaba: A Legal Guide',
    category: 'Property Law',
    excerpt: 'Understanding the specific regulatory landscape of Delta State property titles.',
    content: 'Full length article content about land disputes in Asaba...',
    date: 'Oct 12, 2025',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    alt: 'Property lawyer verifying land title in Asaba Delta State',
    metaTitle: 'Land Disputes in Asaba | Legal Advice | O.E. Agbatutu',
    metaDescription: 'Expert legal guidance on resolving land disputes in Asaba, Delta State. Learn about titles, governor\'s consent, and property litigation.',
    keywords: ['Land Disputes Asaba', 'Property Lawyer Delta State', 'Land Titles Nigeria', 'Governor\'s Consent Delta']
  },
  {
    id: '2',
    slug: 'burden-of-proof-litigation',
    title: 'The Burden of Proof in Civil Litigation Above ₦10M',
    category: 'Civil Procedure',
    excerpt: 'Key strategies for plaintiffs in high-stakes commercial litigation.',
    content: 'Strategic insights into the burden of proof...',
    date: 'Nov 05, 2025',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    alt: 'Courtroom proceedings in Delta State High Court',
    metaTitle: 'Civil Litigation Burden of Proof | O.E. Agbatutu & Co',
    metaDescription: 'Understanding the burden of proof in high-value civil litigation in Delta State. Strategies for commercial disputes above ₦10M.',
    keywords: ['Civil Litigation Asaba', 'Delta State High Court', 'Burden of Proof Nigeria', 'Commercial Disputes']
  },
  {
    id: '3',
    slug: 'trademarking-your-brand',
    title: 'Trademarking Your Brand: Beyond CAC Registration',
    category: 'Legal Insight',
    excerpt: 'Why business certification is only the first step in IP protection.',
    content: 'Deep dive into Intellectual Property...',
    date: 'Dec 01, 2025',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    alt: 'Corporate document processing and trademarking',
    metaTitle: 'Trademarking Your Brand in Nigeria | IP Protection Guide',
    metaDescription: 'Is CAC registration enough? Learn why trademarking is essential for brand protection in Nigeria and how to navigate IP laws.',
    keywords: ['Trademark Nigeria', 'IP Law Asaba', 'Brand Protection Nigeria', 'CAC Registration Delta']
  },
  {
    id: '4',
    slug: 'c-of-o-processing-delta',
    title: 'Complete Guide to C of O in Delta State',
    category: 'Property Law',
    excerpt: 'A comprehensive walkthrough of the Certificate of Occupancy lifecycle.',
    content: 'Detailed explanation of C of O processing...',
    date: 'Jan 10, 2026',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80',
    alt: 'Official property documentation for Delta State',
    metaTitle: 'C of O Processing in Delta State | O.E. Agbatutu',
    metaDescription: 'How to obtain a Certificate of Occupancy (C of O) in Delta State. Timeline, requirements, and legal procedures for property owners.',
    keywords: ['C of O Delta State', 'Asaba Land Registry', 'Certificate of Occupancy Nigeria', 'Land Use Act Delta']
  },
  {
    id: '5',
    slug: 'high-stakes-court-procedure',
    title: 'Court Procedure for High-Value Disputes',
    category: 'Civil Procedure',
    excerpt: 'What to expect when litigating multi-million Naira claims in Asaba.',
    content: 'Legal procedures for major claims...',
    date: 'Feb 15, 2026',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1453948575181-75aaae58211c?auto=format&fit=crop&w=800&q=80',
    alt: 'Legal brief for high value litigation',
    metaTitle: 'High-Value Litigation Procedure Asaba | Legal Intelligence',
    metaDescription: 'What happens when you sue for over ₦10M? A guide to courtroom procedures for high-stakes commercial disputes in Delta State.',
    keywords: ['High Stakes Litigation', 'Asaba Courts', 'Commercial Claims Delta', 'Legal Strategy Nigeria']
  },
  {
    id: '6',
    slug: 'business-registration-asaba',
    title: 'Business Registration Process in Asaba',
    category: 'Document Processing',
    excerpt: 'Express pathways for new corporate entities in Delta State capital.',
    content: 'CAC registration guide...',
    date: 'Mar 01, 2026',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
    alt: 'Business registration documentation',
    metaTitle: 'Register Your Business in Asaba | Express CAC Services',
    metaDescription: 'Start your company correctly. A step-by-step guide to business registration and incorporation in Asaba, Delta State.',
    keywords: ['Business Registration Asaba', 'CAC Delta State', 'Company Incorporation Nigeria']
  },
  {
    id: '7',
    slug: 'real-estate-due-diligence',
    title: 'Due Diligence in Real Estate Transactions',
    category: 'Real Estate Advisory',
    excerpt: 'Avoiding pitfalls in Asaba\'s rapidly expanding property market.',
    content: 'Due diligence checklist...',
    date: 'Apr 20, 2026',
    author: 'O.E. Agbatutu Esq.',
    image: 'https://images.unsplash.com/photo-1460472178825-e51c96267913?auto=format&fit=crop&w=800&q=80',
    alt: 'Asaba real estate advisory',
    metaTitle: 'Real Estate Due Diligence Asaba | Avoid Property Fraud',
    metaDescription: 'Never buy property without a legal search. Learn the essential due diligence steps for real estate in Asaba and surrounding areas.',
    keywords: ['Real Estate Due Diligence', 'Asaba Property Market', 'Legal Search Delta State', 'Property Fraud Protection']
  }
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "WHAT IS THE FULL REGISTERED NAME OF YOUR LAW PRACTICE?",
    subtitle: "Precision in identification is the bedrock of corporate legal standing.",
    microcopy: "Kindly provide accurate information. Precision defines legal excellence.",
    type: 'text'
  },
  {
    id: 2,
    question: "IN WHAT YEAR WAS OE AGBATUTU CHAMBERS ESTABLISHED?",
    subtitle: "A legacy of service is quantified by its temporal foundations.",
    microcopy: "Enter the formal year of establishment.",
    type: 'number'
  },
  {
    id: 4,
    question: "SECURE CONTACT EMAIL ADDRESS",
    subtitle: "Formal communication requires a verified digital correspondence channel.",
    microcopy: "Enter a valid professional email address.",
    type: 'email',
    validation: {
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
      errorMessage: "Please enter a valid professional email address."
    }
  },
  {
    id: 5,
    question: "PRINCIPAL COUNSEL CONTACT NUMBER",
    subtitle: "Immediate communication channel for high-stakes coordination.",
    microcopy: "Include international country code if applicable.",
    type: 'tel',
    validation: {
      pattern: "^[+]?[0-9]{10,15}$",
      errorMessage: "Please enter a valid phone number (10-15 digits)."
    }
  },
  {
    id: 7,
    question: "WHAT ARE THE TOP THREE CORE PRACTICE AREAS GENERATING THE HIGHEST REVENUE?",
    subtitle: "Strategic focus determines the economic vitality of the firm.",
    microcopy: "You MUST select exactly three areas of primary focus.",
    type: 'multi-select',
    options: [
      'Civil Litigation', 'Property Law', 'Corporate Advisory', 'Taxation',
      'Intellectual Property', 'Estate & Probate', 'Criminal Defense',
      'Commercial Contracts', 'Government Advisory'
    ],
    validation: {
      minItems: 3,
      maxItems: 3,
      errorMessage: "Strategic precision requires selecting exactly three areas."
    }
  }
];
