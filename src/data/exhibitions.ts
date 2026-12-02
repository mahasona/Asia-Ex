import type { Exhibition } from '../types/kiosk';

export const EXHIBITIONS: Exhibition[] = [
  {
    id: 'colombo-motor-show',
    slug: 'colombo-motor-show',
    name: 'Colombo Motor Show',
    shortName: 'Colombo Motor Show',
    category: 'Automotive & Mobility',
    edition: '18th Annual Edition',
    dates: 'November 19 – 22, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Sirimavo Bandaranaike Exhibition Halls A & B',
    openingHours: '10:00 AM – 8:00 PM Daily',
    logoVariant: 'motor-show',
    logoImage: '/assets/aistudio/motor_show_65f9430d.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/colombo_motor_show_1795194053621.jpg',
    heroVideoUrl: 'https://youtu.be/vUsaKJHE0zo',
    registrationUrl: 'https://asiaexhibitions.com/register/colombo-motor-show',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(235, 118, 56, 0.28) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(235, 118, 56, 0.08)',
      borderTint: 'rgba(244, 162, 97, 0.34)',
      accentColor: '#F6A95C',
    },
    overview: [
      "Sri Lanka's largest and most influential international automotive exposition, bringing together global vehicle manufacturers, electric mobility pioneers, luxury dealerships, and precision engineering brands under one roof.",
      'Spanning indoor pavilions and outdoor showcase arenas at BMICH, the exhibition draws motoring enthusiasts, corporate fleet buyers, and industry leaders seeking the latest in performance vehicles, EV charging infrastructure, and automotive accessories.',
    ],
    highlights: [
      {
        title: 'Electric & Hybrid Mobility Pavilion',
        detail:
          'Dedicated showcase featuring next-generation electric sedans, plug-in hybrids, and residential fast-charging solutions.',
      },
      {
        title: 'Classic & Supercars Concours',
        detail:
          'Curated display of rare heritage automobiles alongside contemporary luxury grand tourers and custom builds.',
      },
      {
        title: 'Aftermarket, Lubricants & Telematics Zone',
        detail:
          'Over 120 trade stalls representing global tyre brands, performance detailing studios, and connected fleet systems.',
      },
      {
        title: 'Live Product Unveilings & Financing Desks',
        detail:
          'Exclusive Sri Lankan model launches paired with on-site leasing consultations from leading financial partners.',
      },
    ],
  },
  {
    id: 'kedella-construction-expo',
    slug: 'kedella-construction-expo',
    name: 'Kedella Construction Expo',
    shortName: 'Kedella Construction',
    category: 'Housing & Architecture',
    edition: 'Colombo Flagship Edition',
    dates: 'November 12 – 14, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Main Convention Hall & Pavilion C',
    openingHours: '10:00 AM – 8:00 PM Daily',
    logoVariant: 'kedella-construction',
    logoImage: '/assets/aistudio/Kedella_236d611f.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/kedella_construction_expo_1795194357309.jpg',
    heroVideoUrl: 'https://www.youtube.com/watch?v=2f2F0PkXu1E',
    registrationUrl: 'https://asiaexhibitions.com/register/kedella-construction-expo',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(56, 132, 246, 0.3) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(56, 132, 246, 0.08)',
      borderTint: 'rgba(116, 174, 255, 0.34)',
      accentColor: '#7CB8FF',
    },
    overview: [
      "Sri Lanka's premier residential architecture, housing, and building solutions exhibition, uniting property developers, architectural practices, material suppliers, and home-financing institutions.",
      'Designed for discerning homeowners, architects, and real estate investors, Kedella Construction Expo showcases sustainable tropical building technologies, luxury apartment projects, and turnkey construction services.',
    ],
    highlights: [
      {
        title: 'Architectural & Property Showcase',
        detail:
          'Scale models and private consultations from leading Colombo residential developers, condominium groups, and chartered architects.',
      },
      {
        title: 'Sustainable Building & Solar Systems',
        detail:
          'Energy-efficient roofing, rooftop solar integration, rainwater harvesting, and thermally insulated glazing assemblies.',
      },
      {
        title: 'Stone, Timber & Surface Finishes Gallery',
        detail:
          'Hands-on material libraries displaying Italian porcelain, natural granite, treated Ceylon teak, and architectural coatings.',
      },
      {
        title: 'Home Loan & Advisory Counters',
        detail:
          'Direct pre-approval guidance and preferential exhibition rates offered by national commercial banking partners.',
      },
    ],
  },
  {
    id: 'the-wedding-show',
    slug: 'the-wedding-show',
    name: 'The Wedding Show',
    shortName: 'The Wedding Show',
    category: 'Bridal Couture & Events',
    edition: 'Grand Annual Showcase',
    dates: 'February 12 – 14, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Sirimavo Bandaranaike Exhibition Complex',
    openingHours: '10:00 AM – 8:00 PM Daily',
    logoVariant: 'wedding-show',
    logoImage: '/assets/aistudio/WD_a254bf1f.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/the_wedding_show_1795194027989.jpg',
    heroVideoUrl: 'https://www.youtube.com/watch?v=uyJd209Q45E',
    registrationUrl: 'https://asiaexhibitions.com/register/the-wedding-show',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(218, 108, 146, 0.28) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(218, 108, 146, 0.08)',
      borderTint: 'rgba(240, 158, 186, 0.34)',
      accentColor: '#F3A8C3',
    },
    overview: [
      "Sri Lanka's most celebrated bridal couture and wedding planning exhibition—expanded internationally to Melbourne, Australia—connecting engaged couples with master designers, jewellers, hospitality venues, and floral architects.",
      'Across three curated days, visitors experience bespoke couture presentations, heritage Kandyan and contemporary Western bridal styling, destination wedding packages, and premier banquet showcases.',
    ],
    highlights: [
      {
        title: 'Couture Bridal & Groom Runway',
        detail:
          'Daily live fashion presentations debuting seasonal collections from Sri Lanka’s foremost bridal ateliers and menswear tailors.',
      },
      {
        title: 'Fine Jewellery & Gem Pavilions',
        detail:
          'Certified Ceylon sapphires, handcrafted traditional bridal sets, and bespoke diamond engagement collections.',
      },
      {
        title: 'Five-Star Hospitality & Floral Scenography',
        detail:
          'Full-scale reception tablescapes, luxury hotel ballroom consultations, and destination honeymoon itineraries.',
      },
      {
        title: 'Photography, Cinema & Styling Specialists',
        detail:
          'One-on-one portfolio reviews with award-winning editorial photographers, cinematographers, and celebrity hair and makeup artists.',
      },
    ],
  },
  {
    id: 'motor-ev-tech-show',
    slug: 'motor-ev-tech-show',
    name: 'Motor EV Tech Show',
    shortName: 'Motor EV Tech Show',
    category: 'Electric Mobility & Clean Tech',
    edition: 'EV Innovation Edition',
    dates: 'March 26 – 28, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Exhibition Halls A & D',
    openingHours: '10:00 AM – 8:00 PM Daily',
    logoVariant: 'motor-show',
    logoImage: '/assets/aistudio/motor_ac490b40.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/colombo_motor_show_1795194053621.jpg',
    heroVideoUrl: 'https://youtu.be/ABH_KMkptco',
    registrationUrl: 'https://asiaexhibitions.com/register/motor-ev-tech-show',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(34, 178, 146, 0.28) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(34, 178, 146, 0.08)',
      borderTint: 'rgba(94, 214, 186, 0.34)',
      accentColor: '#6ADCC2',
    },
    overview: [
      'A dedicated electric vehicle and future mobility exposition showcasing next-generation battery electric cars, two-wheelers, commercial EVs, smart charging networks, and clean automotive engineering across Sri Lanka.',
      'Motor EV Tech Show connects international EV manufacturers, battery technology innovators, solar-charging specialists, and sustainability-focused drivers in an interactive technical showcase at BMICH.',
    ],
    highlights: [
      {
        title: 'Next-Gen Battery Electric Vehicles',
        detail:
          'Hands-on showcase of zero-emission sedans, compact urban EVs, electric motorcycles, and commercial fleet vans.',
      },
      {
        title: 'Fast Charging & Solar Grid Integration',
        detail:
          'Live demonstrations of DC rapid chargers, smart home wallboxes, and solar-powered charging infrastructure.',
      },
      {
        title: 'Battery Diagnostics & Drivetrain Engineering',
        detail:
          'Technical exhibits covering lithium-iron-phosphate battery packs, thermal management, and EV maintenance systems.',
      },
      {
        title: 'Connected Mobility & Green Financing',
        detail:
          'Smart telematics platforms paired with green vehicle leasing consultations and energy-efficiency briefings.',
      },
    ],
  },
  {
    id: 'ev-motor-show',
    slug: 'ev-motor-show',
    name: 'EV Motor Show',
    shortName: 'EV Motor Show',
    category: 'Electric Vehicles & Green Mobility',
    edition: 'Annual Colombo EV Edition',
    dates: 'August 25 – 27, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Grand Exhibition Concourse',
    openingHours: '10:00 AM – 8:30 PM Daily',
    logoVariant: 'motor-show',
    logoImage: '/assets/aistudio/EV_6c23ea24.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/colombo_motor_show_1795194053621.jpg',
    heroVideoUrl: 'https://youtu.be/oAkmJWHZ03Q',
    registrationUrl: 'https://asiaexhibitions.com/register/ev-motor-show',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(126, 198, 54, 0.28) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(126, 198, 54, 0.08)',
      borderTint: 'rgba(156, 224, 96, 0.34)',
      accentColor: '#9CE060',
    },
    overview: [
      'Colombo EV Motor Show is a flagship showcase dedicated entirely to electric cars, urban e-mobility, zero-emission transport solutions, and sustainable motoring across Sri Lanka.',
      'Bringing together authorized EV dealers, electric two-wheeler brands, home charging providers, and green finance partners, the show gives prospective buyers an immersive look into the future of clean driving.',
    ],
    highlights: [
      {
        title: 'All-Electric Passenger & SUV Showcase',
        detail:
          'Side-by-side comparison of flagship electric SUVs, city hatchbacks, and long-range executive EVs.',
      },
      {
        title: 'E-Scooters, E-Bikes & Urban Micro-Mobility',
        detail:
          'Dedicated pavilion featuring commuter electric two-wheelers, swappable battery stations, and smart urban transport.',
      },
      {
        title: 'Home Wallbox & Public Charging Networks',
        detail:
          'Live consultations with certified installers for solar-integrated home charging and nationwide fast-charge memberships.',
      },
      {
        title: 'EV Financing, Insurance & Ownership Clinics',
        detail:
          'Specialized green auto loans, EV warranty guidance, and total-cost-of-ownership sessions with industry experts.',
      },
    ],
  },
  {
    id: 'construct-exhibition',
    slug: 'construct-exhibition',
    name: 'Construct Exhibition',
    shortName: 'Construct Exhibition',
    category: 'Engineering & Infrastructure',
    edition: 'National Trade Exposition',
    dates: 'August 20 – 12, 2027',
    venue: 'BMICH, Colombo 07',
    hallInfo: 'Halls A, B & Outdoor Heavy Equipment Plaza',
    openingHours: '10:00 AM – 7:30 PM Daily',
    logoVariant: 'construct-exhibition',
    logoImage: '/assets/aistudio/construct_906df6de.png',
    cardTheme: 'light',
    hideCardMeta: true,
    buttonVariant: 'outline',
    heroImage: '/src/assets/images/construct_exhibition_1795194187117.jpg',
    heroVideoUrl: 'https://www.youtube.com/watch?v=9NAtySieATo',
    registrationUrl: 'https://asiaexhibitions.com/register/construct-exhibition',
    accent: {
      glow: 'radial-gradient(85% 75% at 50% 0%, rgba(42, 168, 214, 0.3) 0%, rgba(16, 24, 58, 0) 75%)',
      surfaceTint: 'rgba(42, 168, 214, 0.08)',
      borderTint: 'rgba(104, 206, 240, 0.34)',
      accentColor: '#76D4F4',
    },
    overview: [
      "A cornerstone B2B trade exposition dedicated to civil engineering, industrial building materials, structural systems, and heavy construction machinery serving South Asia's evolving infrastructure landscape.",
      'Bringing together contractors, structural engineers, procurement directors, and international suppliers, Construct Exhibition facilitates direct technical evaluation and strategic commercial partnerships.',
    ],
    highlights: [
      {
        title: 'Structural Steel, Facade & Glazing Systems',
        detail:
          'High-load architectural steelwork, curtain-wall engineering, precast concrete solutions, and seismic-ready fixtures.',
      },
      {
        title: 'Heavy Machinery & Site Automation Plaza',
        detail:
          'Outdoor demonstrations of earthmoving equipment, modular scaffolding, laser surveying tools, and site safety systems.',
      },
      {
        title: 'MEP, HVAC & Industrial Electrical Solutions',
        detail:
          'Commercial climate engineering, vertical transport systems, backup power generation, and smart building management.',
      },
      {
        title: 'Industry Trade Delegation & Technical Briefings',
        detail:
          'B2B matchmaking sessions connecting international material exporters with Sri Lankan project consultants and contractors.',
      },
    ],
  },
];
