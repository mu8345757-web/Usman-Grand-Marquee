export const IMAGES = {
  heroFacade: '/assets/aistudio/image_d947e120.png',
  banquetHall: '/src/assets/images/banquet_hall_interior_1798529859887.jpg',
  weddingStage: '/src/assets/images/service_wedding_stage_1798529859740.jpg',
  birthdayCake: '/src/assets/images/service_birthday_cake_1798529860395.jpg',
  corporateEvent: '/src/assets/images/service_corporate_event_1798529861160.jpg',
  socialGathering: '/src/assets/images/service_social_gathering_1798529861166.jpg',
  aboutLoungeHall: '/src/assets/images/about_lounge_hall_1798530108929.jpg',
  facilityAisleHall: '/src/assets/images/facility_aisle_hall_1798530109133.jpg',
  avatarAliRaza: '/src/assets/images/avatar_ali_raza_1798530109871.jpg',
  birthdayPartyRoom: '/src/assets/images/service_birthday_party_room_1798530303475.jpg',
  luxuryLoungeSetup: '/src/assets/images/service_luxury_lounge_setup_1798530305154.jpg',
  acFacility: '/src/assets/images/service_ac_facility_1798530304989.jpg',
  foodBuffet: '/src/assets/images/gallery_food_buffet_1798530450158.jpg',
  redCarpetAisle: '/src/assets/images/gallery_red_carpet_aisle_1798530448666.jpg',
  goldenStage: '/src/assets/images/gallery_golden_stage_1798530449712.jpg',
  vintageCamera: '/src/assets/images/gallery_vintage_camera_1798530448811.jpg',
  trophyAward: '/src/assets/images/trophy_star_award_1798530597585.jpg',
  avatarMudasir: '/src/assets/images/avatar_mudasir_1798530598401.jpg',
  avatarHassan: '/src/assets/images/avatar_hassan_1798530598450.jpg',
  darkGoldMap: '/src/assets/images/contact_dark_gold_map_1798531048063.jpg',
} as const;

export type ReviewCategory = 'wedding' | 'birthday' | 'corporate' | 'food' | 'setup';

export interface Review {
  id: string;
  name: string;
  initial: string;
  avatarColor: string;
  avatarImage?: string;
  category?: ReviewCategory;
  rating: number;
  timeAgo: string;
  comment: string;
  fullComment?: string;
}

export interface ServiceItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  icon: 'rings' | 'gift' | 'briefcase' | 'users' | 'food' | 'sofa' | 'ac';
  image: string;
  description: string;
  features: string[];
  startingPrice: string;
  capacity: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hall' | 'stage' | 'entrance' | 'events';
  image: string;
  objectPosition?: string;
}

export interface PackageOption {
  id: string;
  name: string;
  pricePerHead: number;
  summary: string;
}

export interface Booking {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  packageType: string;
  specialRequests: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed';
  totalEstimate: number;
}

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ali Raza',
    initial: 'A',
    avatarColor: '#2563c2',
    avatarImage: IMAGES.avatarAliRaza,
    category: 'wedding',
    rating: 4,
    timeAgo: '3 months ago',
    comment: 'Setup bht acha hy Khana aur service 3rd class hy Rates bht zyda high hain ...',
    fullComment:
      'Setup bht acha hy Khana aur service 3rd class hy Rates bht zyda high hain, lekin hall ka interior aur lighting waqai kaafi grand aur spacious hai.',
  },
  {
    id: 'rev-2',
    name: 'Sara Malik',
    initial: 'S',
    avatarColor: '#7e3fa8',
    category: 'setup',
    rating: 5,
    timeAgo: '5 months ago',
    comment: 'Beautiful venue, excellent decoration and cooperative staff. Highly recommended!',
  },
  {
    id: 'rev-3',
    name: 'Mudasir Ahmad',
    initial: 'M',
    avatarColor: '#3f76a8',
    avatarImage: IMAGES.avatarMudasir,
    category: 'food',
    rating: 4,
    timeAgo: '6 months ago',
    comment: 'Spacious halls, good food and professional management.',
  },
  {
    id: 'rev-4',
    name: 'Kashif Iqbal',
    initial: 'K',
    avatarColor: '#1f8a4c',
    category: 'corporate',
    rating: 4,
    timeAgo: '7 months ago',
    comment: 'A very nice marquee with luxurious setup and helpful staff.',
  },
  {
    id: 'rev-5',
    name: 'Hassan Raza',
    initial: 'H',
    avatarColor: '#4a5568',
    avatarImage: IMAGES.avatarHassan,
    category: 'birthday',
    rating: 4,
    timeAgo: '8 months ago',
    comment: 'Overall experience was good, especially the decoration.',
  },
  {
    id: 'rev-6',
    name: 'Ayesha Khan',
    initial: 'A',
    avatarColor: '#8d3da3',
    category: 'wedding',
    rating: 4,
    timeAgo: '9 months ago',
    comment: 'Amazing place for weddings and family events.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding',
    titleLine1: 'Wedding',
    titleLine2: 'Ceremony',
    fullTitle: 'Wedding Ceremony',
    icon: 'rings',
    image: IMAGES.weddingStage,
    description: 'Royal Barat, Valima, and Nikah arrangements featuring lush floral stage arches, warm chandelier lighting, ivory draping, and a grand red carpet entrance.',
    features: [
      'Designer floral bridal stage & plush loveseat',
      'Grand red carpet entry & floral walkway',
      'Private air-conditioned bridal dressing suite',
      'Dedicated banquet floor supervisors & waitstaff',
    ],
    startingPrice: 'PKR 150,000',
    capacity: 'Up to 1,200 guests',
  },
  {
    id: 'birthday',
    titleLine1: 'Birthday',
    titleLine2: 'Parties',
    fullTitle: 'Birthday Parties',
    icon: 'gift',
    image: IMAGES.birthdayCake,
    description: 'Stylish milestone birthdays and intimate family celebrations with customized cake pedestals, warm ambient lighting, curated themes, and attentive hospitality.',
    features: [
      'Custom themed backdrop & dessert display table',
      'Curated buffet & live mocktail bar options',
      'Acoustic sound system & photography lighting',
      'Flexible afternoon or evening hall slots',
    ],
    startingPrice: 'PKR 90,000',
    capacity: '80 to 400 guests',
  },
  {
    id: 'corporate',
    titleLine1: 'Corporate',
    titleLine2: 'Events',
    fullTitle: 'Corporate Events',
    icon: 'briefcase',
    image: IMAGES.corporateEvent,
    description: 'Polished conferences, product launches, award nights, and annual corporate galas equipped with wide LED screens, stage lighting, and executive dining.',
    features: [
      'Multi-screen LED stage & podium setup',
      'Professional microphones & concert acoustics',
      'Round-table gala or theater seating layouts',
      'Full backup power & dedicated parking security',
    ],
    startingPrice: 'PKR 120,000',
    capacity: '150 to 1,000 guests',
  },
  {
    id: 'social',
    titleLine1: 'Social',
    titleLine2: 'Gatherings',
    fullTitle: 'Social Gatherings',
    icon: 'users',
    image: IMAGES.socialGathering,
    description: 'Warm family reunions, engagements, anniversary dinners, and festive dholki nights under draped golden ceilings with comfortable seating and rich hospitality.',
    features: [
      'Ivory linen seating with metallic gold accents',
      'Custom traditional & continental menu choices',
      'Full climate-controlled marquee hall comfort',
      'Secure valet parking on Millat Road',
    ],
    startingPrice: 'PKR 95,000',
    capacity: '100 to 800 guests',
  },
];

export const SERVICES_PAGE_ITEMS: ServiceItem[] = [
  {
    id: 'wedding',
    titleLine1: 'Wedding',
    titleLine2: 'Ceremony',
    fullTitle: 'Wedding Ceremony',
    icon: 'rings',
    image: IMAGES.weddingStage,
    description: 'A dream wedding venue with elegant decor and premium arrangements.',
    features: [
      'Designer floral bridal stage & plush loveseat',
      'Grand red carpet entry & floral walkway',
      'Private air-conditioned bridal dressing suite',
      'Dedicated banquet floor supervisors & waitstaff',
    ],
    startingPrice: 'PKR 150,000',
    capacity: 'Up to 1,200 guests',
  },
  {
    id: 'birthday',
    titleLine1: 'Birthday',
    titleLine2: 'Parties',
    fullTitle: 'Birthday Parties',
    icon: 'gift',
    image: IMAGES.birthdayPartyRoom,
    description: "Celebrate life's special moments with style and joy.",
    features: [
      'Custom themed balloon arch & neon Happy Birthday backdrop',
      'Styled dessert & cake pedestal table setup',
      'Curated buffet & mocktail refreshment options',
      'Warm ambient lighting & photography-ready decor',
    ],
    startingPrice: 'PKR 90,000',
    capacity: '80 to 400 guests',
  },
  {
    id: 'corporate',
    titleLine1: 'Corporate',
    titleLine2: 'Events',
    fullTitle: 'Corporate Events',
    icon: 'users',
    image: IMAGES.corporateEvent,
    description: 'Professional setup for business events, seminars and conferences.',
    features: [
      'Multi-screen LED stage & executive podium setup',
      'Professional microphones & concert-grade acoustics',
      'Round-table gala or theater seating layouts',
      'Full backup power & dedicated parking security',
    ],
    startingPrice: 'PKR 120,000',
    capacity: '150 to 1,000 guests',
  },
  {
    id: 'food',
    titleLine1: 'Delicious',
    titleLine2: 'Food',
    fullTitle: 'Delicious Food',
    icon: 'food',
    image: IMAGES.aboutLoungeHall,
    description: 'A variety of delicious dishes prepared by expert chefs.',
    features: [
      'Traditional Pakistani dishes including Mutton Karahi & Biryani',
      'Live BBQ counters, continental starters & dessert bars',
      'Hygienic buffet lines with attentive serving staff',
      'Customizable per-head menu packages',
    ],
    startingPrice: 'PKR 1,450 / head',
    capacity: '100 to 1,200 guests',
  },
  {
    id: 'setup',
    titleLine1: 'Luxurious',
    titleLine2: 'Setup',
    fullTitle: 'Luxurious Setup',
    icon: 'sofa',
    image: IMAGES.luxuryLoungeSetup,
    description: 'Modern and elegant setup for a memorable experience.',
    features: [
      'Plush VIP ivory tufted sofa lounges & glass coffee tables',
      'Floor-to-ceiling champagne silk draping & chandeliers',
      'Tailored floral centerpieces & warm candle lighting',
      'Polished reflective marble walkways',
    ],
    startingPrice: 'Included in packages',
    capacity: 'Full venue styling',
  },
  {
    id: 'ac',
    titleLine1: 'AC',
    titleLine2: 'Facility',
    fullTitle: 'AC Facility',
    icon: 'ac',
    image: IMAGES.acFacility,
    description: 'Fully air-conditioned marquee for your comfort.',
    features: [
      'High-capacity central cooling across the entire marquee',
      'Continuous temperature balance for summer & winter events',
      'Dedicated standby generators for uninterrupted cooling',
      'Air-conditioned bridal suite and VIP family lounges',
    ],
    startingPrice: 'Included with hall',
    capacity: 'Full climate control',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Floral Bridal Stage Setup',
    category: 'stage',
    image: IMAGES.weddingStage,
    objectPosition: 'center center',
  },
  {
    id: 'g-2',
    title: 'Grand Crystal Chandelier Aisle',
    category: 'hall',
    image: IMAGES.facilityAisleHall,
    objectPosition: 'center center',
  },
  {
    id: 'g-3',
    title: 'Grand Chandelier Banquet Hall',
    category: 'hall',
    image: IMAGES.banquetHall,
    objectPosition: 'center center',
  },
  {
    id: 'g-4',
    title: 'Luxury Marble Lounge Hall',
    category: 'hall',
    image: IMAGES.aboutLoungeHall,
    objectPosition: 'center center',
  },
  {
    id: 'g-5',
    title: 'Usman Grand Marquee Exterior (756-1)',
    category: 'entrance',
    image: IMAGES.heroFacade,
    objectPosition: 'center 24%',
  },
  {
    id: 'g-6',
    title: 'Evening Banquet Celebration',
    category: 'events',
    image: IMAGES.socialGathering,
    objectPosition: 'center center',
  },
  {
    id: 'g-7',
    title: 'Corporate Gala Stage & LED',
    category: 'events',
    image: IMAGES.corporateEvent,
    objectPosition: 'center center',
  },
  {
    id: 'g-8',
    title: 'Luxury Birthday Celebration',
    category: 'stage',
    image: IMAGES.birthdayCake,
    objectPosition: 'center center',
  },
];

export type GalleryFilterId =
  | 'all'
  | 'weddings'
  | 'birthdays'
  | 'corporate'
  | 'setup'
  | 'food'
  | 'exterior';

export interface GalleryPageItem {
  id: string;
  label: string;
  title: string;
  category: Exclude<GalleryFilterId, 'all'>;
  categoryLabel: string;
  icon: 'rings' | 'cake' | 'star' | 'briefcase' | 'food' | 'home' | 'gem' | 'crown' | 'camera';
  image: string;
  objectPosition?: string;
}

export const GALLERY_PAGE_ITEMS: GalleryPageItem[] = [
  {
    id: 'gp-1',
    label: 'Wedding Gallery',
    title: 'Grand Red Carpet Wedding Aisle',
    category: 'weddings',
    categoryLabel: 'Weddings',
    icon: 'rings',
    image: IMAGES.redCarpetAisle,
  },
  {
    id: 'gp-2',
    label: 'Birthday Parties',
    title: 'Festive Birthday Banquet Hall',
    category: 'birthdays',
    categoryLabel: 'Birthdays',
    icon: 'cake',
    image: IMAGES.birthdayPartyRoom,
  },
  {
    id: 'gp-3',
    label: 'Event Decoration',
    title: 'Floral Bridal Stage Decoration',
    category: 'setup',
    categoryLabel: 'Setup & Decoration',
    icon: 'star',
    image: IMAGES.weddingStage,
  },
  {
    id: 'gp-4',
    label: 'Corporate Events',
    title: 'Grand Corporate Conference Hall',
    category: 'corporate',
    categoryLabel: 'Corporate Events',
    icon: 'briefcase',
    image: IMAGES.corporateEvent,
  },
  {
    id: 'gp-5',
    label: 'Food Gallery',
    title: 'Luxury Catering Buffet Line',
    category: 'food',
    categoryLabel: 'Food',
    icon: 'food',
    image: IMAGES.foodBuffet,
  },
  {
    id: 'gp-6',
    label: 'Exterior View',
    title: 'Usman Grand Marquee Exterior View (756-1)',
    category: 'exterior',
    categoryLabel: 'Exterior View',
    icon: 'home',
    image: IMAGES.heroFacade,
    objectPosition: 'center 24%',
  },
  {
    id: 'gp-7',
    label: 'Marquee Setup',
    title: 'VIP Sofa Lounge Setup',
    category: 'setup',
    categoryLabel: 'Setup & Decoration',
    icon: 'gem',
    image: IMAGES.aboutLoungeHall,
  },
  {
    id: 'gp-8',
    label: 'Stage Moments',
    title: 'Royal Gold Carved Bridal Stage',
    category: 'weddings',
    categoryLabel: 'Weddings',
    icon: 'crown',
    image: IMAGES.goldenStage,
  },
  {
    id: 'gp-9',
    label: 'Special Moments',
    title: 'Warm Chandelier Dining Setup',
    category: 'birthdays',
    categoryLabel: 'Special Moments',
    icon: 'camera',
    image: IMAGES.banquetHall,
  },
];

export const PACKAGES: PackageOption[] = [
  {
    id: 'standard',
    name: 'Standard Gold Menu',
    pricePerHead: 1450,
    summary: 'Hall decor, Chicken Qorma, Biryani, Naan, Raita, Salad & Drinks',
  },
  {
    id: 'royal',
    name: 'Royal Marquee Package',
    pricePerHead: 1950,
    summary: 'Premium floral stage, Mutton Karahi, Chicken Biryani, BBQ & 2 Desserts',
  },
  {
    id: 'platinum',
    name: 'Platinum Grand Package',
    pricePerHead: 2500,
    summary: 'Designer stage, Live BBQ, Mutton Korma, Continental bar & VIP lounge',
  },
];

export const VENUE_INFO = {
  name: 'Usman Grand Marquee',
  address: 'Usman Grand Marquee, Millat Rd, Millat Town Faisalabad, Pakistan',
  phone: '+92 325 7910222',
  phoneHref: 'tel:+923257910222',
  whatsappHref:
    'https://wa.me/923257910222?text=Assalam-o-Alaikum%20Usman%20Grand%20Marquee,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20event.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Usman+Grand+Marquee+Millat+Rd+Millat+Town+Faisalabad+Pakistan',
  socials: {
    instagram: 'https://www.instagram.com/popular/usman-grand-marquee-faisalabad/',
    facebook:
      'https://www.facebook.com/search/videos/?q=Usman%20Grand%20Marquee%20Millat%20Town%20Faisalabad',
    youtube: 'https://www.youtube.com/results?search_query=Usman+Grand+Marquee+Faisalabad',
    tiktok: 'https://www.tiktok.com/discover/usman-grand-marquee-fsd',
  },
  hours: 'Open · Closes 10 PM',
};
