export const BUSINESS_INFO = {
  name: 'Houston Car Salon',
  category: 'Car Detailing Service',
  tagline: 'Detail • Clean • Protect',
  addressLine1: '1340 N Shepherd Dr,',
  addressLine2: 'Houston, TX 77008, United States',
  fullAddress: '1340 N Shepherd Dr, Houston, TX 77008, United States',
  phoneDisplay: '+1 713-505-7477',
  phoneHref: 'tel:+17135057477',
  whatsappNumber: '17135057477',
  whatsappBaseUrl: 'https://wa.me/17135057477',
  defaultWhatsappMessage:
    'Hello Houston Car Salon! I am interested in booking a car detailing service. Please share your available services and appointment options.',
  googleRating: '4.7',
  googleReviewCount: 35,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Houston+Car+Salon+1340+N+Shepherd+Dr+Houston+TX+77008',
  googleMapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d221592.0734924779!2d-95.6980285!3d29.7956756!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640c7d239d084e3%3A0xd3a0a7db0aecc044!2sHouston%20Car%20Salon!5e0!3m2!1sen!2s!4v1796669584422!5m2!1sen!2s',
  hoursPlaceholder: 'Hours to be confirmed by owner — call or message on WhatsApp for availability.',
} as const;

export function buildWhatsAppUrl(message: string = BUSINESS_INFO.defaultWhatsappMessage): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'exterior-car-wash',
    number: '01',
    title: 'Exterior Car Wash',
    shortDescription:
      'Thorough hand foam wash, wheel and tire cleaning, and spot-free drying tailored to lift road film safely.',
    fullDescription:
      'Our Exterior Car Wash is designed to gently remove Houston road grime, dust, and organic buildup without harsh automated brushes. Every panel, wheel barrel, and trim edge is cleaned using rich snow foam and microfiber wash mitts.',
    highlights: [
      'pH-balanced snow foam pre-soak and two-bucket hand wash',
      'Wheel face, brake caliper, and tire sidewall cleaning',
      'Streak-free exterior glass and mirror finish',
      'Plush microfiber towel and filtered air drying',
    ],
    image: '/src/assets/images/service_exterior_foam_1796670126253.jpg',
    imageAlt: 'Luxury vehicle covered in thick snow foam during an exterior car wash',
    whatsappMessage:
      'Hello Houston Car Salon! I would like to inquire about booking an Exterior Car Wash for my vehicle. Please share available appointment options.',
  },
  {
    id: 'interior-deep-cleaning',
    number: '02',
    title: 'Interior Deep Cleaning',
    shortDescription:
      'Detailed vacuuming, surface sanitization, leather care, and trim restoration across the entire cabin.',
    fullDescription:
      'Interior Deep Cleaning reaches beyond surface tidying to clean vents, console crevices, door panels, cupholders, and seating surfaces so the entire cabin feels fresh and well cared for.',
    highlights: [
      'Complete cabin, trunk, and under-seat debris vacuuming',
      'Soft-brush detailing for vents, switches, and console seams',
      'Leather and vinyl surface cleaning with non-greasy finish',
      'Interior glass, visor mirror, and gauge cluster clarity',
    ],
    image: '/src/assets/images/service_interior_luxury_1796670126085.jpg',
    imageAlt: 'Spotless dark leather luxury car interior after deep cleaning',
    whatsappMessage:
      'Hello Houston Car Salon! I am interested in your Interior Deep Cleaning service. Please share details and appointment availability.',
  },
  {
    id: 'interior-shampoo',
    number: '03',
    title: 'Interior Shampoo',
    shortDescription:
      'Targeted upholstery, carpet, floor mat, and headliner shampooing to lift embedded stains and odors.',
    fullDescription:
      'Designed for fabric seats, carpeted floors, mats, and headliners that need restorative care. Professional shampoo extraction lifts deep-set grime while preserving delicate cabin fabrics.',
    highlights: [
      'Fabric seat and bolster deep shampoo extraction',
      'Carpet, trunk liner, and floor mat stain treatment',
      'Careful headliner cleaning to restore uniform appearance',
      'Controlled moisture extraction for clean drying',
    ],
    image: '/src/assets/images/service_seat_shampoo_1796670127064.jpg',
    imageAlt: 'Technician using an automotive upholstery shampoo extractor on car seats',
    whatsappMessage:
      'Hello Houston Car Salon! I would like to book an Interior Shampoo service for my car seats and carpets. Please let me know available times.',
  },
  {
    id: 'paint-cleaning-care',
    number: '04',
    title: 'Paint Cleaning & Care',
    shortDescription:
      'Deep paint decontamination, gloss enhancement, and protective finishing to restore vibrant clarity.',
    fullDescription:
      'Paint Cleaning & Care targets surface contamination, dullness, and light visual haze left behind by daily driving. We clean and refine your clear coat to bring back rich reflection and sleek smoothness.',
    highlights: [
      'Bonded surface contaminant and tar removal',
      'Machine polishing options to enhance paint depth and clarity',
      'Inspection under dedicated studio lighting',
      'Protective wax or sealant finish application',
    ],
    image: '/src/assets/images/service_paint_correction_1796670128125.jpg',
    imageAlt: 'Gloved detailer polishing a black vehicle hood with a dual-action machine polisher',
    whatsappMessage:
      'Hello Houston Car Salon! I am interested in Paint Cleaning & Care for my vehicle. Could you share available options and appointment times?',
  },
  {
    id: 'professional-car-detailing',
    number: '05',
    title: 'Professional Car Detailing',
    shortDescription:
      'Comprehensive inside-and-out automotive detailing crafted to refresh every visible surface of your vehicle.',
    fullDescription:
      'Our Professional Car Detailing brings together methodical exterior care and thorough cabin restoration for drivers who want every door jamb, badge, seat seam, and painted panel addressed with precision.',
    highlights: [
      'Thorough hand wash, wheel cleaning, and door jamb detailing',
      'Full interior vacuuming, trim cleaning, and glass care',
      'Tailored attention to high-touch cabin and exterior areas',
      'Final studio inspection under crisp detailing lights',
    ],
    image: '/src/assets/images/hero_detailing_studio_1796670125620.jpg',
    imageAlt: 'Black sports coupe under detailing studio lighting with mirror gloss paint',
    whatsappMessage:
      'Hello Houston Car Salon! I would like to inquire about Professional Car Detailing for my vehicle. Please share your available appointment options.',
  },
  {
    id: 'complete-car-care-packages',
    number: '06',
    title: 'Complete Car Care Packages',
    shortDescription:
      'All-in-one vehicle care combining exterior washing, interior shampooing, and paint refinement.',
    fullDescription:
      'When your vehicle deserves a complete top-to-bottom refresh, our Complete Car Care Packages unite exterior washing, paint care, interior deep cleaning, and upholstery shampooing into one cohesive visit.',
    highlights: [
      'Combined exterior foam wash and paint cleaning care',
      'Full interior deep cleaning and fabric shampooing options',
      'Customized around your vehicle size and current condition',
      'Direct consultation prior to service via phone or WhatsApp',
    ],
    image: '/src/assets/images/service_paint_correction_1796670128125.jpg',
    imageAlt: 'Precision automotive paint and full-vehicle detailing package at Houston Car Salon',
    whatsappMessage:
      'Hello Houston Car Salon! I would like to ask about your Complete Car Care Packages and available scheduling options.',
  },
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'search' | 'sparkles' | 'shield' | 'award';
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    description:
      'Every emblem, air vent, door jamb, and seat stitch receives deliberate care so nothing is overlooked.',
    iconName: 'search',
  },
  {
    id: 'professional-car-care',
    title: 'Professional Car Care',
    description:
      'Dedicated automotive wash, shampoo extraction, and polishing techniques matched to your vehicle’s materials.',
    iconName: 'sparkles',
  },
  {
    id: 'quality-focused-service',
    title: 'Quality-Focused Service',
    description:
      'We prioritize thorough, methodical workmanship over rushed assembly-line washes—quality you see up close.',
    iconName: 'shield',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description:
      'Rated 4.7 out of 5 across 35 Google reviews from Houston drivers who value clean interiors and fresh paint.',
    iconName: 'award',
  },
];

export interface GoogleReview {
  id: string;
  reviewerName: string;
  quote: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'review-1',
    reviewerName: 'Marcus R.',
    quote: 'Great service for a great price.',
  },
  {
    id: 'review-2',
    reviewerName: 'Elena G.',
    quote: 'Seats and headliner look brand new after the shampoo and paint looks so fresh.',
  },
  {
    id: 'review-3',
    reviewerName: 'David T.',
    quote: 'Prices are a bit steep but you really see the quality in their work.',
  },
];

export interface ComparisonItem {
  id: string;
  title: string;
  description: string;
  beforeTitle: string;
  afterTitle: string;
  beforeImage: string;
  afterImage: string;
}

export const BEFORE_AFTER_ITEMS: ComparisonItem[] = [
  {
    id: 'exterior-paint',
    title: 'Exterior & Paint Care',
    description:
      'Removes road grime, water spots, and dull surface film to restore deep reflection and clean exterior panels.',
    beforeTitle: 'Before: Road Grime & Unwashed Exterior',
    afterTitle: 'After: Clean Glossy Exterior Finish',
    beforeImage: '/src/assets/images/before_exterior_paint_care_1796671834475.jpg',
    afterImage: '/src/assets/images/hero_detailing_studio_1796670125620.jpg',
  },
  {
    id: 'paint-polishing',
    title: 'Paint Polishing',
    description:
      'Refines swirl marks, micro-marring, and oxidation haze under studio inspection lighting for crisp paint clarity.',
    beforeTitle: 'Before: Swirl Marks & Paint Haze',
    afterTitle: 'After: Machine-Polished Paint Clarity',
    beforeImage: '/src/assets/images/before_paint_polishing_1796671835048.jpg',
    afterImage: '/src/assets/images/service_paint_correction_1796670128125.jpg',
  },
  {
    id: 'interior-shampoo',
    title: 'Interior & Seat Shampoo',
    description:
      'Deep-cleans soiled upholstery, leather seams, carpets, and consoles to leave the cabin fresh and spotless.',
    beforeTitle: 'Before: Stained & Dusty Cabin Interior',
    afterTitle: 'After: Deep-Cleaned & Conditioned Cabin',
    beforeImage: '/src/assets/images/before_interior_shampoo_1796671835090.jpg',
    afterImage: '/src/assets/images/service_interior_luxury_1796670126085.jpg',
  },
  {
    id: 'foam-wash-detail',
    title: 'Foam Wash & Detail',
    description:
      'Encapsulates stubborn dirt and mud with pH-balanced snow foam for a safe, thorough hand wash and detail.',
    beforeTitle: 'Before: Dusty & Mud-Splashed SUV',
    afterTitle: 'After: Snow Foam Pre-Wash & Hand Detail',
    beforeImage: '/src/assets/images/before_foam_wash_detail_1796671836592.jpg',
    afterImage: '/src/assets/images/service_exterior_foam_1796670126253.jpg',
  },
];
