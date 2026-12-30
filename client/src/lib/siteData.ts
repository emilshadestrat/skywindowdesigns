// Shared site data for Sky Window Design & More
// All copy is VERBATIM from the approved copy doc. Do not alter.

// Images are served from this repo (public/media). They previously came from
// the Manus project origin, which was outside our control and held the only
// copy of these files.
//
// The repo stays authoritative; the same files are mirrored to Cloudflare R2.
// assetUrl() returns these paths unchanged unless NEXT_PUBLIC_ASSET_BASE_URL
// is set, so clearing that variable in Netlify rolls every image back onto
// this repo without a code change. See ASSETS.md.

import { assetUrl } from "./assetUrl";

export const IMAGES = {
  logo: assetUrl("/media/sky-logo_37be9c31.png"),
  skyWatermark: assetUrl("/media/SkyLogo(3)_979db2e4.png"),
  hero: assetUrl("/media/hero-coastal-room_f1470a36.jpg"),
  rollerShades: assetUrl("/media/card-roller-shades_e386e217.jpg"),
  draperies: assetUrl("/media/card-draperies_93c27b60.jpg"),
  plantationShutters: assetUrl("/media/card-plantation-shutters_d5eff664.jpg"),
  cellularShades: assetUrl("/media/card-cellular-shades_4d3f568c.jpg"),
  romanShades: assetUrl("/media/card-roman-shades_4565cf07.jpg"),
  motorizedShades: assetUrl("/media/card-motorized-shades_464047a0.jpg"),
};

export const CONTACT = {
  // The sender named in the SMS opt-in, the legal pages and the A2P campaign.
  // It must match the legal name on the A2P brand registration exactly.
  legalName: "Sky Window Design & More, LLC",
  phone: "(251) 206-7319",
  phoneHref: "tel:+12512067319",
  email: "lance@skywindowdesign.com",
  address: {
    street: "25405 Perdido Beach Blvd., Suite 7A",
    city: "Orange Beach",
    state: "AL",
    zip: "36561",
    full: "25405 Perdido Beach Blvd., Suite 7A, Orange Beach, AL 36561",
  },
  // Confirmed by the client 2026-09-24: Monday to Friday only, closed at
  // weekends. This matches the Google Business Profile; the site previously
  // published Saturday 10:00-15:00, which was wrong.
  hours: [
    { day: "Monday–Friday", time: "10:00 a.m.–5:00 p.m." },
    { day: "Saturday–Sunday", time: "Closed" },
  ],
};

export const NAV_LINKS = [
  {
    label: "Window Treatments",
    href: "/window-treatments",
    dropdown: [
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
      { label: "Plantation Shutters", href: "/plantation-shutters" },
      { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Custom Blinds", href: "/blinds" },
    ],
  },
  {
    label: "Design Services",
    href: "/design-services",
    dropdown: [
      { label: "All Design Services", href: "/design-services" },
      { label: "Wallpaper & Interior Design", href: "/wallpaper-interior-design" },
      { label: "Commercial Window Treatments", href: "/commercial-window-treatments" },
      { label: "Visualizer", href: "/visualizer" },
      { label: "Window Treatment Repairs", href: "/window-treatment-repairs" },
    ],
  },
  {
    label: "Service Areas",
    href: null,
    dropdown: [
      { label: "All Service Areas", href: "/service-areas" },
      { label: "Orange Beach, AL", href: "/locations/orange-beach-al" },
      { label: "Gulf Shores, AL", href: "/locations/gulf-shores-al" },
      { label: "Foley, AL", href: "/locations/foley-al" },
      { label: "Fairhope, AL", href: "/locations/fairhope-al" },
      { label: "Pensacola, FL", href: "/locations/pensacola-fl" },
      { label: "Gulf Breeze, FL", href: "/locations/gulf-breeze-fl" },
      { label: "Navarre, FL", href: "/locations/navarre-fl" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact", isCta: true },
];

export const MOBILE_NAV_GROUPS = [
  {
    label: "Window Treatments",
    items: [
      { label: "All Window Treatments", href: "/window-treatments" },
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
      { label: "Plantation Shutters", href: "/plantation-shutters" },
      { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Custom Blinds", href: "/blinds" },
    ],
  },
  {
    label: "Design Services",
    items: [
      { label: "All Design Services", href: "/design-services" },
      { label: "Wallpaper & Interior Design", href: "/wallpaper-interior-design" },
      { label: "Commercial Window Treatments", href: "/commercial-window-treatments" },
      { label: "Visualizer", href: "/visualizer" },
      { label: "Window Treatment Repairs", href: "/window-treatment-repairs" },
    ],
  },
  {
    label: "Service Areas",
    items: [
      { label: "All Service Areas", href: "/service-areas" },
      { label: "Orange Beach, AL", href: "/locations/orange-beach-al" },
      { label: "Gulf Shores, AL", href: "/locations/gulf-shores-al" },
      { label: "Foley, AL", href: "/locations/foley-al" },
      { label: "Fairhope, AL", href: "/locations/fairhope-al" },
      { label: "Pensacola, FL", href: "/locations/pensacola-fl" },
      { label: "Gulf Breeze, FL", href: "/locations/gulf-breeze-fl" },
      { label: "Navarre, FL", href: "/locations/navarre-fl" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const FOOTER_LINKS = {
  services: [
    { label: "Window Treatments", href: "/window-treatments" },
    { label: "Roller Shades", href: "/roller-shades" },
    { label: "Motorized Shades", href: "/motorized-shades" },
    { label: "Draperies & Curtains", href: "/draperies-curtains" },
    { label: "Plantation Shutters", href: "/plantation-shutters" },
    { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
    { label: "Roman Shades", href: "/roman-shades" },
    { label: "Custom Blinds", href: "/blinds" },
  ],
  moreServices: [
    { label: "Wallpaper & Interior Design", href: "/wallpaper-interior-design" },
    { label: "Commercial", href: "/commercial-window-treatments" },
    { label: "Repairs", href: "/window-treatment-repairs" },
    { label: "Visualizer", href: "/visualizer" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  serviceArea: [
    { label: "All Service Areas", href: "/service-areas" },
    { label: "Orange Beach, AL", href: "/locations/orange-beach-al" },
    { label: "Gulf Shores, AL", href: "/locations/gulf-shores-al" },
    { label: "Foley, AL", href: "/locations/foley-al" },
    { label: "Fairhope, AL", href: "/locations/fairhope-al" },
    { label: "Pensacola, FL", href: "/locations/pensacola-fl" },
    { label: "Gulf Breeze, FL", href: "/locations/gulf-breeze-fl" },
    { label: "Navarre, FL", href: "/locations/navarre-fl" },
  ],
};

export const TRUST_ITEMS = [
  "Locally Owned & Operated",
  "Professional Measure & Installation",
];

// Product card data for homepage
export const PRODUCT_CARDS = [
  {
    title: "Roller Shades",
    img: IMAGES.rollerShades,
    desc: "Clean profile with choices for filtered light, privacy, glare management, room darkening and motorized operation.",
    href: "/roller-shades",
  },
  {
    title: "Draperies & Curtains",
    img: IMAGES.draperies,
    desc: "Softness, texture and pattern with custom fabric, lining, hardware and fullness coordinated with the rest of the room.",
    href: "/draperies-curtains",
  },
  {
    title: "Plantation Shutters",
    img: IMAGES.plantationShutters,
    desc: "An architectural look with adjustable louvers for light and privacy control.",
    href: "/plantation-shutters",
  },
  {
    title: "Cellular Shades",
    img: IMAGES.cellularShades,
    desc: "A structured shade design that can help support comfort while giving you flexible options for privacy and daylight.",
    href: "/cellular-honeycomb-shades",
  },
  {
    title: "Roman Shades",
    img: IMAGES.romanShades,
    desc: "Fabric and tailored style with choices for folds, fabrics, lining options and operating methods.",
    href: "/roman-shades",
  },
  {
    title: "Motorized Shades",
    img: IMAGES.motorizedShades,
    desc: "Make daily window control easier, especially for hard-to-reach windows, large openings and rooms where scheduled operation is useful.",
    href: "/motorized-shades",
  },
];

export const HOMEPAGE_FAQS = [
  {
    q: "What types of window treatments does Sky Window Design and More offer?",
    a: "We offer custom shades, blinds, shutters, draperies, curtains, motorized options, wallpaper and related interior design solutions. Available styles depend on the project and selected product.",
  },
  {
    q: "Do you serve areas outside Orange Beach, Alabama?",
    a: "Yes. Our service area includes Gulf Shores, Foley, Fairhope, Pensacola, Gulf Breeze and Navarre. Contact us to confirm service availability for your location.",
  },
  {
    q: "Can I visit a showroom to see products in person?",
    a: "Yes. Visit Sky Window Design and More at 25405 Perdido Beach Blvd., Suite 7A, Orange Beach, Alabama. Contact us before visiting to confirm current hours and consultation availability.",
  },
  {
    q: "Are motorized window treatments available?",
    a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform.",
  },
  {
    q: "Do you offer free in-home consultations?",
    a: "Yes. We offer free in-home consultations throughout our service area. We bring samples, take measurements and discuss options so you can make an informed decision without leaving your home.",
  },
  {
    q: "How long does installation typically take?",
    a: "Installation time depends on the number of windows and the complexity of the treatment. Most residential projects are completed in a single day. We will provide a timeline during your consultation.",
  },
  {
    q: "Can you match existing draperies or decor?",
    a: "Yes. We help coordinate fabric, color and material with your existing decor. Bring photos or swatches to your consultation and we will find options that complement your space.",
  },
  {
    q: "What warranty or guarantee do you provide?",
    a: "We stand behind our work with a satisfaction guarantee. Product warranties vary by manufacturer and product line. We review the specific warranty details with you before you make a final selection.",
  },
];

export const PROCESS_STEPS = [
  {
    num: "1",
    title: "Tell Us About the Room",
    body: "Share what you want to improve, whether that is glare, privacy, style, comfort, operation or a combination of needs.",
  },
  {
    num: "2",
    title: "Compare Options at the Showroom",
    body: "Browse materials, fabrics and operating methods. We help you compare the details that matter for the space.",
  },
  {
    num: "3",
    title: "Confirm the Project Details",
    body: "We review the measurements, product choices and installation plan so you know what to expect before moving forward.",
  },
  {
    num: "4",
    title: "Professional Installation",
    body: "Our team installs with precision and care. We confirm everything looks and works right before we leave.",
  },
];

// Page data for standard pages
export interface PageSection {
  heading: string;
  body: string;
  /** Optional contextual links shown under the body (rendered on location pages). */
  links?: { label: string; href: string }[];
}

export interface PageData {
  slug: string;
  title: string;
  meta: string;
  canonical: string;
  breadcrumb: { label: string; url?: string }[];
  h1: string;
  sections: PageSection[];
  ctas: { label: string; href: string; variant: string }[];
  relatedLinks?: { label: string; href: string }[];
  schemaType: string;
  schemaName: string;
}

export const PAGES: Record<string, PageData> = {
  "window-treatments": {
    slug: "window-treatments",
    title: "Window Treatment Types: Shades, Blinds, Shutters & Drapes",
    meta: "Compare custom window treatment types: roller and solar shades, cellular and Roman shades, blinds, plantation shutters, draperies and motorized options.",
    canonical: "https://skywindowdesign.com/window-treatments",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments" }],
    h1: "Custom Window Treatments: Shades, Blinds, Shutters and Draperies",
    sections: [
      { heading: "Choose the Right Window Treatment", body: "Every room has different needs. A bedroom may need privacy and a softer level of light. A living area may need glare management without losing the feeling of an open view. A tall or hard-to-reach window may be easier to operate with motorization. A business may need a consistent look across several rooms.\n\nWe help you compare the details that matter, including light control, privacy, fabric, material, operation, maintenance and overall style. The goal is a window treatment that looks right and works well for the space." },
      { heading: "Roller and Solar Shades", body: "Roller shades offer a clean profile with choices for filtered light, privacy, glare management, room darkening and motorized operation. Solar shades reduce glare without blocking the view." },
      { heading: "Draperies, Curtains and Roman Shades", body: "Custom draperies and curtains add softness, texture and pattern. Roman shades bring fabric and tailored style to the window. Fabric, lining, hardware and fullness can be coordinated with the rest of the room." },
      { heading: "Shutters, Blinds and Cellular Shades", body: "Plantation shutters provide an architectural look with adjustable louvers. Custom blinds offer material, color, louver and operating options. Cellular shades use a structured shade design that can help support comfort while giving you flexible options for privacy and daylight." },
      { heading: "Motorized and Smart Options", body: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and platform." },
      { heading: "Start Your Project", body: "Schedule a consultation to discuss the room, compare options and confirm the project details." },
    ],
    ctas: [{ label: "Schedule a Consultation", href: "/contact", variant: "primary" }, { label: "Visit the Orange Beach Showroom", href: "/about", variant: "secondary" }],
    relatedLinks: [
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
      { label: "Plantation Shutters", href: "/plantation-shutters" },
      { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Custom Blinds", href: "/blinds" },
      { label: "Visualizer", href: "/visualizer" },
    ],
    schemaType: "Service",
    schemaName: "Window Treatments",
  },
  "roller-shades": {
    slug: "roller-shades",
    title: "Roller Shades Orange Beach, AL | Sky Window Design",
    meta: "Explore custom roller shades in Orange Beach, Alabama, with light-filtering, solar, privacy, blackout and motorized options.",
    canonical: "https://skywindowdesign.com/roller-shades",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Roller Shades" }],
    h1: "Roller Shades for Orange Beach, Alabama Homes and Businesses",
    sections: [
      { heading: "Light Filtering and Privacy Options", body: "Roller shades offer a range of light-control choices. Filtered options let natural light in while reducing glare. Privacy fabrics block direct visibility without darkening the room completely. Room-darkening configurations may be available depending on the selected shade and fabric." },
      { heading: "Solar Shades for Glare Management", body: "Solar roller shades reduce glare and UV exposure while preserving the view. The openness factor affects how much light passes through and how clearly you can see out. The right openness depends on the window, the room and your comfort goals." },
      { heading: "Blackout and Room-Darkening Choices", body: "Blackout roller shades block light for rooms where darkness matters, such as bedrooms and media rooms. Actual room-darkening performance depends on the fabric, window coverage and installation." },
      { heading: "Manual, Cordless and Motorized Operation", body: "Roller shades are available with manual, cordless and motorized operation. Motorized compatibility depends on the selected shade, motor, hub and control platform." },
      { heading: "Find the Right Roller Shade", body: "Schedule a consultation to discuss the room, compare fabric options and confirm the project details." },
    ],
    ctas: [{ label: "Schedule a Consultation", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Window Treatments", href: "/window-treatments" },
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
    ],
    schemaType: "Service",
    schemaName: "Roller Shades",
  },
  "motorized-shades": {
    slug: "motorized-shades",
    title: "Motorized Shades Orange Beach, AL | Sky Window Design",
    meta: "Make everyday window control easier with motorized shades in Orange Beach, Alabama, including scheduling and smart-home options where supported.",
    canonical: "https://skywindowdesign.com/motorized-shades",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Motorized Shades" }],
    h1: "Motorized Shades for Orange Beach, Alabama Homes and Businesses",
    sections: [
      { heading: "Why Homeowners Choose Motorization", body: "Motorized shades can make daily window control easier, especially for hard-to-reach windows, large openings and rooms where scheduled operation is useful. Motorization may be available for selected shades and window-treatment systems." },
      { heading: "Control Options and Scheduling", body: "Motorized window treatments may support scheduled operation, group control and smart-home integration. Compatibility depends on the selected shade, motor, hub and control platform." },
      { heading: "Hard-to-Reach Windows", body: "Tall windows, large sliding doors and windows above furniture can be difficult to operate manually. Motorized options can make these openings easier to control daily." },
      { heading: "Cordless and Child-Safety-Focused Choices", body: "Cordless operating systems remove exposed cords for a cleaner look and may support child-safety goals. The available cordless options depend on the selected product." },
      { heading: "Plan a Connected Window Treatment", body: "Schedule a consultation to discuss the space, compare motorized options and confirm compatibility with the selected products." },
    ],
    ctas: [{ label: "Plan Motorized Window Treatments", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Cellular Shades", href: "/cellular-honeycomb-shades" },
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Commercial Window Treatments", href: "/commercial-window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Motorized Shades",
  },
  "draperies-curtains": {
    slug: "draperies-curtains",
    title: "Draperies and Curtains Orange Beach, AL | Custom Design",
    meta: "Create a softer room with custom draperies and curtains in Orange Beach, Alabama, with fabric, lining, hardware and privacy options.",
    canonical: "https://skywindowdesign.com/draperies-curtains",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Draperies and Curtains" }],
    h1: "Draperies and Curtains for Orange Beach, Alabama Homes",
    sections: [
      { heading: "Custom Drapery Styles", body: "Custom draperies and curtains add softness, texture and pattern to a room. Styles range from tailored panels to relaxed looks. The right style depends on the room, the fabric and your overall design goals." },
      { heading: "Fabric, Lining and Hardware", body: "Fabric, lining, hardware and fullness can be coordinated with the rest of the room and selected around your light and privacy goals. The available options depend on the project and selected materials." },
      { heading: "Privacy and Light Management", body: "Drapery fabric weight, lining type and fullness affect how much light and privacy a room receives. We help you compare the options that fit the space." },
      { heading: "Layered Window Treatments", body: "Draperies can be layered with shades, blinds or shutters for added control and depth. The combination depends on the window, the room and your goals." },
      { heading: "Start With a Design Consultation", body: "Schedule a consultation to discuss the room, compare fabric and style options and confirm the project details." },
    ],
    ctas: [{ label: "Schedule a Consultation", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Wallpaper & Interior Design", href: "/wallpaper-interior-design" },
      { label: "Window Treatments", href: "/window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Draperies and Curtains",
  },
  "plantation-shutters": {
    slug: "plantation-shutters",
    title: "Plantation Shutters Orange Beach, AL | Custom Design",
    meta: "Add structured style and adjustable light control with custom plantation shutters in Orange Beach, Alabama, designed around your windows.",
    canonical: "https://skywindowdesign.com/plantation-shutters",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Plantation Shutters" }],
    h1: "Plantation Shutters for Orange Beach, Alabama Homes",
    sections: [
      { heading: "A Structured Look With Flexible Light Control", body: "Plantation shutters provide an architectural look with adjustable louvers for light and privacy control. Louver size affects how much light enters the room and how clearly you can see through." },
      { heading: "Material and Moisture Considerations", body: "Material and moisture considerations depend on the selected product and room. The right material depends on the window, the location and your maintenance preferences." },
      { heading: "Privacy and Ventilation", body: "Adjustable louvers let you control privacy and airflow at the same time. Tilt the louvers up for ventilation and privacy, or adjust them for light control throughout the day." },
      { heading: "Shutters for Coastal Interiors", body: "Bright coastal light can create glare and affect comfort. Plantation shutters offer a structured solution with adjustable control. The final result depends on the selected product and installation." },
      { heading: "Request a Consultation", body: "Schedule a consultation to discuss the space, compare material and louver options and confirm the project details." },
    ],
    ctas: [{ label: "Explore Plantation Shutters", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Window Treatments", href: "/window-treatments" },
      { label: "Custom Blinds", href: "/blinds" },
      { label: "Motorized Shades", href: "/motorized-shades" },
    ],
    schemaType: "Service",
    schemaName: "Plantation Shutters",
  },
  "cellular-honeycomb-shades": {
    slug: "cellular-honeycomb-shades",
    title: "Cellular Shades Orange Beach, AL | Comfort and Light Control",
    meta: "Explore cellular and honeycomb shades in Orange Beach, Alabama, with privacy, light-filtering, room-darkening and flexible operating options.",
    canonical: "https://skywindowdesign.com/cellular-honeycomb-shades",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Cellular Shades" }],
    h1: "Cellular and Honeycomb Shades for Orange Beach, Alabama Homes",
    sections: [
      { heading: "How Honeycomb Construction Works", body: "Cellular shades use a structured shade design that can help support comfort while giving you flexible options for privacy and daylight. The honeycomb construction creates air pockets that may affect how a room feels." },
      { heading: "Light Filtering and Room Darkening", body: "Light-filtering, room-darkening and top-down configurations may be available depending on the selection. Actual room-darkening performance depends on the fabric, window coverage and installation." },
      { heading: "Privacy and Top-Down Options", body: "Top-down and bottom-up options let you control privacy while maintaining natural light from above. The available configurations depend on the selected shade." },
      { heading: "Comfort and Insulation Potential", body: "Cellular shades may support a more comfortable-feeling room, depending on the product and installation. Window size, glass, orientation, installation and the selected shade all affect the result." },
      { heading: "Choose a Configuration", body: "Schedule a consultation to discuss the room, compare cellular shade options and confirm the project details." },
    ],
    ctas: [{ label: "Compare Cellular Shade Options", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Window Treatments", href: "/window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Cellular Shades",
  },
  "roman-shades": {
    slug: "roman-shades",
    title: "Roman Shades Orange Beach, AL | Custom Fabric Options",
    meta: "Bring fabric, texture and tailored style to your windows with custom Roman shades in Orange Beach, Alabama.",
    canonical: "https://skywindowdesign.com/roman-shades",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Roman Shades" }],
    h1: "Roman Shades for Orange Beach, Alabama Homes",
    sections: [
      { heading: "Classic and Contemporary Roman Styles", body: "Roman shades bring fabric and tailored style to the window. Choose from different folds, fabrics, lining options and operating methods to create a look that fits the room." },
      { heading: "Fabric, Fold and Lining Choices", body: "The fabric, fold style and lining affect the look, the light control and the overall feel of the room. We help you compare the options that work for the space." },
      { heading: "Light Control and Privacy", body: "Roman shades may be available in light-filtering, privacy and room-darkening configurations. The final result depends on the fabric, lining, window coverage and installation." },
      { heading: "Manual and Motorized Options", body: "Roman shades are available with manual and motorized operating systems. Motorized compatibility depends on the shade, motor, hub and control platform." },
      { heading: "Coordinate the Room", body: "Roman shades can be coordinated with draperies, wallpaper and other design elements for a more finished look." },
    ],
    ctas: [{ label: "Design Custom Roman Shades", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
      { label: "Wallpaper & Interior Design", href: "/wallpaper-interior-design" },
      { label: "Motorized Shades", href: "/motorized-shades" },
    ],
    schemaType: "Service",
    schemaName: "Roman Shades",
  },
  "blinds": {
    slug: "blinds",
    title: "Custom Blinds Orange Beach, AL | Light and Privacy Control",
    meta: "Compare custom blinds in Orange Beach, Alabama, with material, color, louver and operating options for homes and offices.",
    canonical: "https://skywindowdesign.com/blinds",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Window Treatments", url: "/window-treatments" }, { label: "Custom Blinds" }],
    h1: "Custom Blinds for Orange Beach, Alabama Homes and Offices",
    sections: [
      { heading: "Wood, Composite and Metal-Look Options", body: "Custom blinds are available in wood, composite and metal-look materials. The right material depends on the room, the moisture level and your maintenance preferences. Availability and performance depend on the selected product." },
      { heading: "Light Direction and Privacy", body: "Adjustable louvers let you control light direction and privacy. Tilt the louvers for light control, or raise and lower the blinds for full coverage." },
      { heading: "Moisture-Prone Room Considerations", body: "Material choices for moisture-prone rooms depend on the selected product. We help you compare options that fit the space and your maintenance goals." },
      { heading: "Cordless and Motorized Options", body: "Cordless and motorized operating systems may be available for selected blinds. Compatibility depends on the product and control system." },
      { heading: "Find Your Best Fit", body: "Schedule a consultation to discuss the room, compare material and operating options and confirm the project details." },
    ],
    ctas: [{ label: "Compare Custom Blinds", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Plantation Shutters", href: "/plantation-shutters" },
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Window Treatments", href: "/window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Custom Blinds",
  },
  "wallpaper-interior-design": {
    slug: "wallpaper-interior-design",
    title: "Wallpaper and Interior Design Orange Beach, AL",
    meta: "Coordinate wallpaper, fabrics and window treatments in Orange Beach, Alabama for a more finished, cohesive interior.",
    canonical: "https://skywindowdesign.com/wallpaper-interior-design",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Wallpaper and Interior Design" }],
    h1: "Wallpaper and Interior Design for Orange Beach, Alabama Homes",
    sections: [
      { heading: "Coordinate Color, Texture and Pattern", body: "Wallpaper can set the tone for a room and coordinate with window treatments for a more finished look. The right pattern and scale depend on the room, the window treatments and your overall design goals." },
      { heading: "Pair Wallpaper With Window Treatments", body: "Wallpaper and window treatments work together to create a cohesive interior. Fabric draperies, tailored Roman shades or plantation shutters can all be coordinated with the wallpaper choice. The final plan depends on the window and room." },
      { heading: "Room-by-Room Design Guidance", body: "We help you compare options for each room, including pattern scale, color coordination and the relationship between the wallpaper and the window treatments. The goal is a cohesive look that fits the space." },
      { heading: "Residential and Select Commercial Projects", body: "Wallpaper and interior design services are available for residential projects and select commercial spaces. Contact us to discuss the scope and confirm availability." },
      { heading: "Plan Your Interior Update", body: "Schedule a consultation to discuss the room, compare wallpaper and window treatment options and confirm the project details." },
    ],
    ctas: [{ label: "Plan a Coordinated Interior", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
      { label: "Roman Shades", href: "/roman-shades" },
      { label: "Commercial Window Treatments", href: "/commercial-window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Wallpaper and Interior Design",
  },
  "commercial-window-treatments": {
    slug: "commercial-window-treatments",
    title: "Commercial Window Treatments Orange Beach, AL",
    meta: "Plan commercial window treatments in Orange Beach, Alabama, for offices, hospitality spaces, restaurants, rentals and businesses.",
    canonical: "https://skywindowdesign.com/commercial-window-treatments",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Commercial Window Treatments" }],
    h1: "Commercial Window Treatments for Orange Beach, Alabama Businesses",
    sections: [
      { heading: "Solutions for Business Spaces", body: "Commercial window treatments serve offices, hospitality spaces, restaurants, vacation rentals and other businesses. The right solution depends on the space, the operating needs and the project scope." },
      { heading: "Light, Privacy and Glare Management", body: "Business spaces often need consistent light control and privacy across multiple rooms or units. Roller shades, solar shades and other commercial-grade options may be available depending on the selected product. Performance depends on the selected material and installation." },
      { heading: "Durability and Daily Operation", body: "Commercial window treatments should support daily operation and regular use. Material choices depend on the space and the operating requirements." },
      { heading: "Motorized Options for Larger Spaces", body: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform." },
      { heading: "Request a Commercial Consultation", body: "Contact us to discuss the space, the operating needs and the project scope. We will help you compare options and determine the next step." },
    ],
    ctas: [{ label: "Request a Commercial Consultation", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Motorized Shades", href: "/motorized-shades" },
      { label: "Roller Shades", href: "/roller-shades" },
      { label: "Draperies & Curtains", href: "/draperies-curtains" },
    ],
    schemaType: "Service",
    schemaName: "Commercial Window Treatments",
  },
  "about": {
    slug: "about",
    title: "About Sky Window Design and More | Orange Beach, AL",
    meta: "Meet Sky Window Design and More, a local Orange Beach showroom for custom shades, blinds, shutters, draperies and interior design.",
    canonical: "https://skywindowdesign.com/about",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "About" }],
    h1: "About Sky Window Design and More",
    sections: [
      { heading: "A Practical Design Approach", body: "A window treatment should do more than fill a window. It should fit the room, support the customer's goals and coordinate with the overall interior. We start by asking what you want to improve, then discuss the materials, fabrics, light-control levels and operating methods that may fit." },
      { heading: "Options for Homes and Businesses", body: "Some customers want a clean shade for daily privacy. Others want draperies that add texture, shutters that create an architectural look or motorization for hard-to-reach windows. Businesses may need a consistent treatment plan across several spaces. The right recommendation depends on the project." },
      { heading: "Visit the Orange Beach Showroom", body: "Visit Sky Window Design and More at 25405 Perdido Beach Blvd., Suite 7A, Orange Beach, Alabama." },
      { heading: "Start With a Conversation", body: "Bring your questions, room photos, measurements or inspiration. We will help you organize the options and determine the next step." },
    ],
    ctas: [{ label: "Schedule a Consultation", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [],
    schemaType: "AboutPage",
    schemaName: "About Sky Window Design and More",
  },
  "visualizer": {
    slug: "visualizer",
    title: "Window Treatment Visualizer | Orange Beach, AL",
    meta: "Explore window treatment styles, fabrics and operating options before your Orange Beach consultation.",
    canonical: "https://skywindowdesign.com/visualizer",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Visualizer" }],
    h1: "Visualize Your Window Treatments",
    sections: [
      { heading: "How the Visualizer Works", body: "The visualizer helps you explore window treatment styles, fabrics and operating options before your consultation. Select a product type, a room context and your design goals to see how different treatments may look in the space. The visualizer is illustrative — final fabric, color and configuration must be confirmed against physical samples at the showroom." },
      { heading: "Explore by Product Type", body: "Browse window treatment categories including plantation shutters, roller shades, Roman shades, motorized and smart shades, drapes and curtains, cellular and honeycomb shades, and wallpaper options." },
      { heading: "Choose by Room and Goal", body: "Filter by room type, light-control goals, privacy needs and operating preferences. The visualizer helps you organize your favorites before the consultation." },
      { heading: "Bring Your Favorites to a Consultation", body: "Save your favorite looks and bring them to a consultation. We will help you compare the options, confirm product availability and determine the next step." },
    ],
    ctas: [{ label: "Start Exploring", href: "/contact", variant: "primary" }, { label: "Schedule a Consultation", href: "/contact", variant: "secondary" }],
    relatedLinks: [
      { label: "Window Treatments", href: "/window-treatments" },
    ],
    schemaType: "WebPage",
    schemaName: "Window Treatment Visualizer",
  },
  "window-treatment-repairs": {
    slug: "window-treatment-repairs",
    title: "Window Treatment Repairs Orange Beach, AL",
    meta: "Request a consultation for window treatment repairs in Orange Beach, Alabama. Scope, fees and availability depend on the product and location.",
    canonical: "https://skywindowdesign.com/window-treatment-repairs",
    breadcrumb: [{ label: "Home", url: "/" }, { label: "Repairs" }],
    h1: "Window Treatment Repairs for Orange Beach, Alabama",
    sections: [
      { heading: "Repair Consultation", body: "Request a consultation to discuss the issue. We will review the product, the problem and the available repair options. Fees and repair scope must be confirmed after the product and issue are reviewed. Do not assume a repair price from a general estimate." },
      { heading: "Common Repair Questions", body: "We address questions about cord replacement, mechanism repair, fabric replacement and hardware adjustments. Availability depends on the product and the parts." },
      { heading: "When Replacement May Make More Sense", body: "In some cases, replacement may be more cost-effective than repair. We will help you compare the options and determine the best path forward." },
      { heading: "Service Area and Next Steps", body: "Repair services are available within our service area. Contact us to discuss the issue, confirm service availability and request a consultation." },
    ],
    ctas: [{ label: "Request Repair Help", href: "/contact", variant: "primary" }, { label: "Call (251) 206-7319", href: "tel:+12512067319", variant: "secondary" }],
    relatedLinks: [
      { label: "Window Treatments", href: "/window-treatments" },
    ],
    schemaType: "Service",
    schemaName: "Window Treatment Repairs",
  },
};

// Shared so the /design-services page and its structured data cannot drift apart.
// The questions every product and service page shows in its FAQ section. One
// list feeds both the visible accordion (StandardPage) and the FAQ markup the
// server sends (app/_lib/seo.ts), so the two cannot drift apart.
export function standardPageFaqs(data: PageData): { q: string; a: string }[] {
  return [
    { q: `What is included in a free consultation for ${data.schemaName}?`, a: "We discuss the room, compare product options, review measurements and confirm the project details. There is no obligation to purchase." },
    { q: "How long does installation take?", a: "Installation time depends on the product, the number of windows and the scope of the project. We confirm the timeline before moving forward." },
    { q: "Are motorized window treatments available?", a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform." },
    { q: "Do you serve areas outside Orange Beach, Alabama?", a: "Yes. Our service area includes Gulf Shores, Foley, Fairhope, Pensacola, Gulf Breeze and Navarre. Contact us to confirm service availability for your location." },
  ];
}

export const DESIGN_SERVICE_SLUGS = [
  "wallpaper-interior-design",
  "commercial-window-treatments",
  "visualizer",
  "window-treatment-repairs",
];

export interface CityPageData {
  slug: string;
  title: string;
  meta: string;
  canonical: string;
  area: string;
  h1: string;
  sections: PageSection[];
  faqs: { q: string; a: string }[];
}

export const CITY_PAGES: Record<string, CityPageData> = {
  // Orange Beach is the home city, not a travel-to area: this page leads with the
  // showroom rather than the "serving X from Orange Beach" line the other six use.
  "orange-beach-al": {
    slug: "orange-beach-al",
    title: "Window Treatments in Orange Beach, AL | Sky Window Design",
    meta: "Custom window treatments in Orange Beach, Alabama. Visit our Perdido Beach Blvd showroom for shades, blinds, shutters, draperies and motorized options.",
    canonical: "https://skywindowdesign.com/locations/orange-beach-al",
    area: "Orange Beach, AL",
    h1: "Window Treatments in Orange Beach, Alabama",
    sections: [
      { heading: "A Window Treatment Showroom in Orange Beach", body: "Sky Window Design & More is based in Orange Beach, Alabama, at 25405 Perdido Beach Blvd., Suite 7A. Orange Beach is not a territory we drive out to. It is where the showroom sits, where the samples are kept and where most consultations begin.\n\nThat matters more than it sounds. Fabric, louver and opacity choices are difficult to judge from a website photograph, because the same roller shade reads differently against Gulf light than it does on a screen. Seeing a sample in your hand, held against the light, is a faster way to decide than comparing swatch images." },
      { heading: "Built for Gulf-Front Light and Salt Air", body: "Orange Beach windows work harder than most. South-facing glass takes direct sun for a large part of the day, water reflects a second round of glare back into the room, and salt air reaches anything near an open door or balcony.\n\nThat changes which options are worth comparing. Solar and roller shades are often discussed first because they can cut glare while keeping the view, and the openness factor of the fabric is what drives that trade-off. Room-darkening and blackout choices come up for bedrooms that face the water. Material and finish choices matter more near the Gulf than they do inland, and we will talk through what holds up in a coastal setting before you choose." },
      { heading: "Condos, Second Homes and Vacation Rentals", body: "A large share of Orange Beach property is not a full-time residence. Condos along Perdido Beach Blvd, second homes, and short-term rentals each ask something different from a window treatment.\n\nRental turnover rewards treatments that are simple to operate and straightforward to clean, because every guest will handle them. Condo and HOA settings sometimes carry rules about what the exterior-facing side of a treatment may look like — if your building has them, bring them to the consultation and we will work inside them. Owners who are away for stretches often ask about scheduling and remote operation, which motorized systems may support depending on the product." },
      { heading: "Shades, Blinds, Shutters and Draperies", body: "The showroom carries custom shades, blinds, shutters, draperies and curtains. Roller and solar shades offer a clean profile with choices for filtered light, privacy, room darkening and motorized operation. Cellular shades use a structured design that can support a more comfortable-feeling room. Plantation shutters give an architectural look with adjustable louvers. Custom draperies, curtains and Roman shades add fabric, texture and pattern, with lining, hardware and fullness coordinated to the room.\n\nWe help you compare the details that decide the outcome: light control, privacy, fabric, material, operation, maintenance and overall style. The right answer depends on the window, the room and how the space is actually used." },
      { heading: "Motorized and Smart Options", body: "Motorized options may be available for selected shades and window-treatment systems. Where supported, they allow scheduling, grouped control of several windows, and operation of tall or hard-to-reach glass that is awkward to work by hand — common in Orange Beach homes with high living-room windows facing the water.\n\nCompatibility depends on the selected shade, motor, hub and control platform. Bring your smart-home setup to the consultation and we will confirm what works together before anything is ordered." },
      { heading: "Wallpaper and Interior Design", body: "Alongside window treatments, Sky Window Design & More offers wallpaper and interior design services. That combination is uncommon among window-treatment businesses on this coast, and it is useful when a room is being handled as a whole rather than window by window — coordinating a drapery fabric with a wall covering, or planning treatments as part of a wider refresh." },
      { heading: "Consultations, Measuring and Installation in Orange Beach", body: "Free in-home consultations are available in Orange Beach, along with professional measuring and installation. Custom treatments are made to the measured opening, so accurate measuring is what keeps the finished product fitting the window.\n\nCall 251-206-7319 or use the contact form to arrange a consultation. The showroom is open Monday to Friday and closed at weekends, so plan a visit on a weekday and confirm current hours before you travel. We also serve Gulf Shores, Foley, Fairhope and nearby Florida communities from this location. Inland in Foley, where homes are mostly lived in year-round, the brief shifts toward daily use and consistency across the whole house.", links: [
        { label: "Window treatments in Foley, AL", href: "/locations/foley-al" },
        { label: "Window treatments in Gulf Shores, AL", href: "/locations/gulf-shores-al" },
      ] },
    ],
    faqs: [
      { q: "Where is your Orange Beach showroom?", a: "Sky Window Design & More is at 25405 Perdido Beach Blvd., Suite 7A, Orange Beach, AL 36561. The showroom is open Monday to Friday and closed at weekends. Contact us before visiting to confirm current hours and consultation availability." },
      { q: "What window treatments work best for Gulf-front windows?", a: "Solar and roller shades are often compared first for glare on water-facing glass, because they can reduce glare while keeping the view, and the fabric openness controls that balance. Room-darkening and blackout options are common for bedrooms facing the Gulf. The right choice depends on the window, the room and how much light you want to keep." },
      { q: "Do you work with condos and vacation rentals in Orange Beach?", a: "Yes. Our services include commercial and rental property work, including condos and vacation rentals. If your building or HOA has rules about window treatments, bring them to the consultation so options can be compared inside those requirements." },
      { q: "Is the in-home consultation free?", a: "Yes. Free in-home consultations are available, along with professional measuring and installation. Contact us to schedule and to confirm service availability." },
      { q: "Are motorized shades available in Orange Beach?", a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform, so it is confirmed during the consultation rather than assumed." },
      { q: "Do you offer wallpaper and interior design as well?", a: "Yes. Alongside window treatments, we offer wallpaper and interior design services, which is useful when a room is being planned as a whole rather than window by window." },
    ],
  },
  "gulf-shores-al": {
    slug: "gulf-shores-al",
    title: "Window Treatments in Gulf Shores, AL | Sky Window Design",
    meta: "Custom window treatments for Gulf Shores, Alabama homes, condos and rentals. Shades, blinds, shutters and draperies from our Orange Beach showroom.",
    canonical: "https://skywindowdesign.com/locations/gulf-shores-al",
    area: "Gulf Shores, AL",
    h1: "Window Treatments in Gulf Shores, Alabama",
    sections: [
      { heading: "Serving Gulf Shores From the Orange Beach Showroom", body: "Sky Window Design & More is about fifteen minutes east of Gulf Shores, at 25405 Perdido Beach Blvd., Suite 7A in Orange Beach. Gulf Shores customers are welcome to come and handle samples before deciding anything, and free in-home consultations are available across the city.\n\nThat matters here more than it does inland. Fabric openness, louver width and opacity are difficult to judge from a photograph, and the same roller shade reads differently against Gulf light than it does on a screen. Holding a swatch up to the light is faster than comparing product images." },
      { heading: "West Beach, the Fort Morgan Road and the Glare Problem", body: "Gulf Shores windows face an unusual amount of light. South-facing glass takes direct sun for most of the day, the water reflects a second round of glare back into the room, and properties along West Beach and the Fort Morgan peninsula often have wide spans of glass pointed straight at it.\n\nThat shapes which options are worth comparing. Solar and roller shades come up first because the openness of the fabric decides the trade-off between cutting glare and keeping the view. Room-darkening and blackout fabrics come up for bedrooms on the Gulf side. Materials and finishes near salt air are a different conversation from materials inland, and we will talk through what holds up before you choose." },
      { heading: "Rental Turnover Is a Design Constraint", body: "Gulf Shores has one of the heaviest short-term rental markets on this coast, and a rental window treatment is handled by a different person every week. That rewards simple operation and straightforward cleaning over anything delicate or fiddly.\n\nCordless options remove a cord that guests can tangle or damage. Motorised systems can be grouped so a whole room operates together, which is easier to explain in a welcome book than a wand-by-wand routine. Where a treatment is likely to take wear, the replaceable component matters more than the premium fabric. Tell us the property is a rental and the recommendation changes." },
      { heading: "Condo Buildings and HOA Rules", body: "Many Gulf Shores condos publish rules about what the outward-facing side of a window treatment may look like, so that the building reads consistently from the beach. Some specify a colour, some specify a liner, some only rule out certain looks.\n\nIf your building has them, bring them to the consultation. Working inside a published rule at the design stage is straightforward; discovering it after an order is placed is not. Where a rule limits the exterior appearance, there is usually still a free choice on the room side." },
      { heading: "Shades, Blinds, Shutters and Draperies", body: "The showroom carries custom shades, blinds, shutters, draperies and curtains. Roller and solar shades give a clean profile with filtered-light, privacy, room-darkening and motorised options. Cellular shades use a structured design that can support a more comfortable-feeling room. Plantation shutters give an architectural look with adjustable louvers, and they suit the older cottages off the beach road as readily as new construction. Custom draperies, curtains and Roman shades add fabric and pattern, with lining, hardware and fullness coordinated to the room.\n\nWhat decides the outcome is the same list every time: light control, privacy, fabric, material, operation, maintenance and overall style." },
      { heading: "Motorised and Smart Options", body: "Motorised options may be available for selected shades and window-treatment systems. In Gulf Shores they come up most often for two reasons: tall Gulf-facing windows that are awkward to reach, and owners who are away for stretches and want scheduling or remote control of a property they are not standing in.\n\nCompatibility depends on the selected shade, motor, hub and control platform. Bring your smart-home setup to the consultation and we will confirm what works together before anything is ordered." },
      { heading: "Wallpaper and Interior Design", body: "Alongside window treatments, Sky Window Design & More offers wallpaper and interior design services. That pairing is uncommon among window-treatment businesses on this coast, and it is useful when a Gulf Shores property is being handled as a whole rather than window by window, or when a rental is being refreshed between seasons." },
      { heading: "Booking a Gulf Shores Consultation", body: "Free in-home consultations are available in Gulf Shores, along with professional measuring and installation. Custom treatments are made to the measured opening, so accurate measuring is what keeps the finished product fitting the window.\n\nCall 251-206-7319 or use the contact form. The showroom is open Monday to Friday, so plan a visit on a weekday, and confirm current hours before you travel. If your home is inland in Foley rather than on the beach, see our Foley page, where the advice centres on year-round living rather than rentals and Gulf glare.", links: [
        { label: "Window treatments in Foley, AL", href: "/locations/foley-al" },
      ] },
    ],
    faqs: [
      { q: "Do you serve Gulf Shores from Orange Beach?", a: "Yes. The showroom is at 25405 Perdido Beach Blvd., Suite 7A in Orange Beach, roughly fifteen minutes from Gulf Shores, and free in-home consultations are available across the city." },
      { q: "What works best on Gulf-facing windows in Gulf Shores?", a: "Solar and roller shades are usually compared first, because the openness of the fabric controls the balance between cutting glare and keeping the view. Room-darkening and blackout fabrics are common for bedrooms on the Gulf side. The right choice depends on the window, the room and how much light you want to keep." },
      { q: "Do you work with vacation rentals in Gulf Shores?", a: "Yes. For rentals we lean toward simple operation and straightforward cleaning, because a different guest handles the treatment every week. Tell us the property is a rental and the recommendation changes." },
      { q: "My condo building has rules about window treatments. Can you work within them?", a: "Yes. Bring the building or HOA requirements to the consultation and options will be compared inside them. Where a rule limits the exterior appearance, there is usually still a free choice on the room side." },
      { q: "Are motorised shades available in Gulf Shores?", a: "Motorised options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform, so it is confirmed during the consultation rather than assumed." },
      { q: "When can I visit the showroom?", a: "The showroom is open Monday to Friday and closed at weekends. Contact us before travelling to confirm current hours and consultation availability." },
    ],
  },
  "foley-al": {
    slug: "foley-al",
    title: "Window Treatments in Foley, AL | Sky Window Design",
    meta: "Custom window treatments for Foley, Alabama homes. Shades, blinds, shutters, draperies and wallpaper, with free in-home consultation and installation.",
    canonical: "https://skywindowdesign.com/locations/foley-al",
    area: "Foley, AL",
    h1: "Window Treatments in Foley, Alabama",
    sections: [
      { heading: "Foley Is Not a Beach Project", body: "Foley sits about ten miles inland from the Gulf, and that changes the brief more than people expect. Homes here are mostly lived in year-round rather than rented by the week, they are not taking direct salt spray, and the light coming through a Foley window is ordinary Alabama sun rather than sun plus reflection off the water.\n\nSo the conversation is different from a beachfront one. Less about surviving turnover and glare off the Gulf, more about how a room is used every day for years — which windows get the afternoon heat, which rooms need to go properly dark, and what the whole house should look like together." },
      { heading: "Year-Round Homes and Whole-House Projects", body: "A full-time residence tends to be done room by room over time, or all at once during a renovation, rather than fitted out quickly between bookings. That means consistency across the house matters: the same family of treatments running through the living areas, with the bedrooms and bathrooms handled differently where privacy or darkness calls for it.\n\nIt also means the daily details carry more weight. A treatment in a rental is operated by a stranger for a week. A treatment in your own home is operated by you twice a day for a decade, so how it feels to raise and lower, and how easily it cleans, are worth more than they look on a showroom floor." },
      { heading: "New Construction and Larger Windows", body: "Newer Foley subdivisions tend toward bigger glass and taller openings than older stock, which raises questions the smaller windows never did: reach, weight, and whether a window that is genuinely awkward to work by hand should be motorised.\n\nIf you are building or have just moved in, the useful time to talk is before the furniture is placed. Measuring happens on the finished opening, but deciding the direction early avoids a treatment that fights the room it lands in." },
      { heading: "Shades, Blinds, Shutters and Draperies", body: "The showroom carries custom shades, blinds, shutters, draperies and curtains. Cellular shades use a structured design that can support a more comfortable-feeling room, which comes up often for Foley bedrooms and west-facing living rooms. Plantation shutters give an architectural look with adjustable louvers and suit the porches and traditional facades common here. Roller and solar shades offer a clean profile with filtered-light, privacy, room-darkening and motorised options. Custom draperies, curtains and Roman shades add fabric, texture and pattern, with lining, hardware and fullness coordinated to the room.\n\nWhat decides the outcome is always the same list: light control, privacy, fabric, material, operation, maintenance and overall style.", links: [
        { label: "Cellular shades", href: "/cellular-honeycomb-shades" },
        { label: "Plantation shutters", href: "/plantation-shutters" },
        { label: "Roller and solar shades", href: "/roller-shades" },
        { label: "Custom blinds", href: "/blinds" },
      ] },
      { heading: "Custom Curtains, Drapes and Roman Shades in Foley", body: "Custom draperies and curtains add softness, texture and pattern to a room, from tailored panels to relaxed looks. Fabric, lining, hardware and fullness are coordinated with the rest of the room and chosen around your light and privacy goals, because fabric weight and lining type decide how much light comes through. In a Foley bedroom that needs to go properly dark, that usually means a lined drapery; in a living room, it may mean a lighter fabric layered over a shade, blind or shutter for added control.\n\nRoman shades bring the same fabric-led look in a tailored form. Fold style, fabric and lining change the look and the light control, and Roman shades can be made in light-filtering, privacy and room-darkening configurations with manual or motorized operation. Both can be coordinated with wallpaper when a room is being planned as a whole.", links: [
        { label: "Custom draperies and curtains", href: "/draperies-curtains" },
        { label: "Roman shades", href: "/roman-shades" },
        { label: "Wallpaper and interior design", href: "/wallpaper-interior-design" },
      ] },
      { heading: "Blinds for Everyday Light Control", body: "Custom blinds are available in wood, composite and metal-look materials. Adjustable louvers let you tilt for light direction and privacy, or raise the blind for a clear window. Material matters most in bathrooms and other moisture-prone rooms, so we compare options that suit the room and how much maintenance you want. Cordless and motorized operating systems may be available for selected blinds, depending on the product and control system." },
      { heading: "Motorized Shades and Blinds in Foley", body: "Motorized options may be available for selected shades, blinds and window-treatment systems. In Foley they come up most often for tall or hard-to-reach windows in newer homes, large sliding doors and windows above furniture, and for scheduling in rooms that take heavy afternoon sun. Where supported, motorized treatments can run on a schedule, operate as a group and connect to a smart-home system. Cordless operating systems are another way to remove exposed cords for a cleaner look.\n\nCompatibility depends on the selected shade, motor, hub and control platform. Bring your smart-home setup to the consultation and we will confirm what works together before anything is ordered.", links: [
        { label: "Motorized shades and smart control", href: "/motorized-shades" },
      ] },
      { heading: "Wallpaper and Interior Design", body: "Alongside window treatments, Sky Window Design & More offers wallpaper and interior design services. That combination is uncommon among window-treatment businesses in this area, and it is particularly useful on a year-round home, where a room is usually being planned as a whole — a drapery fabric chosen against a wall covering, or treatments planned as part of a wider refresh rather than window by window." },
      { heading: "Booking a Foley Consultation", body: "Free in-home consultations are available in Foley, along with professional measuring and installation. Custom treatments are made to the measured opening, so accurate measuring is what keeps the finished product fitting the window.\n\nCall 251-206-7319 or use the contact form to arrange a visit. The showroom is at 25405 Perdido Beach Blvd., Suite 7A in Orange Beach and is open Monday to Friday, so plan a showroom visit on a weekday and confirm current hours before you travel." },
    ],
    faqs: [
      { q: "Do you cover Foley, or only the beach towns?", a: "Foley is a regular service area. Free in-home consultations, professional measuring and installation are all available there, from the showroom in Orange Beach." },
      { q: "Is the advice different for a Foley home than a beachfront one?", a: "Yes. Foley homes are mostly lived in year-round rather than rented weekly, and sit about ten miles inland, so they are not exposed to salt spray or glare reflected off the Gulf. The emphasis moves toward daily use, consistency across the house, and rooms that take heavy afternoon sun." },
      { q: "I am building a new home in Foley. When should we talk?", a: "Before the furniture is placed. Measuring has to happen on the finished opening, but deciding the direction early avoids ending up with a treatment that fights the room. Newer Foley homes also tend to have taller windows, which raises reach and operation questions worth settling early." },
      { q: "Do you make custom curtains and drapes for Foley homes?", a: "Yes. Custom draperies, curtains and Roman shades are available for Foley homes, with fabric, lining, hardware and fullness coordinated to the room and your light and privacy goals. Free in-home consultations, measuring and installation are available in Foley." },
      { q: "How much do custom window treatments cost in Foley?", a: "It depends on the product, the number and size of the windows, the fabric or material and whether you choose manual, cordless or motorized operation. Custom treatments are made to the measured opening, so pricing is confirmed after measuring during a free in-home consultation." },
      { q: "Do you repair blinds and shades in Foley?", a: "Repair services are available within our service area, which includes Foley. We review the product and the problem first, covering questions such as cord replacement, mechanism repair, fabric replacement and hardware adjustments, and confirm the fees and repair scope before any work. Availability depends on the product and the parts." },
      { q: "Can you do the whole house rather than one room?", a: "Yes. Whole-house projects are common for year-round homes, usually running one family of treatments through the living areas and handling bedrooms and bathrooms differently where privacy or darkness calls for it." },
      { q: "Are motorized blinds and shades available in Foley?", a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform, so it is confirmed during the consultation rather than assumed." },
      { q: "When is the showroom open?", a: "Monday to Friday; it is closed at weekends. Contact us before travelling to confirm current hours and consultation availability." },
    ],
  },
  // Fairhope and Pensacola were rebuilt on the Foley / Gulf Shores pattern
  // (keyword-cluster pass, 2026-11-18). Each leans on what is actually different
  // about the town, and Daphne is deliberately not named: it has no page of its own.
  "fairhope-al": {
    slug: "fairhope-al",
    title: "Blinds & Curtains in Fairhope, AL | Sky Window Design",
    meta: "Custom blinds, curtains, draperies and cellular shades for Fairhope, Alabama homes, with free in-home consultation, measuring and installation.",
    canonical: "https://skywindowdesign.com/locations/fairhope-al",
    area: "Fairhope, AL",
    h1: "Blinds, Curtains and Window Treatments in Fairhope, Alabama",
    sections: [
      { heading: "Serving Fairhope From the Orange Beach Showroom", body: "Sky Window Design & More is based at 25405 Perdido Beach Blvd., Suite 7A in Orange Beach, about 25 miles from Fairhope across Baldwin County. Fairhope is a regular part of our service area, and free in-home consultations are available there, along with professional measuring and installation.\n\nMost Fairhope projects start at home rather than in the showroom. We bring samples to the consultation, so you can hold a fabric, louver or lining against your own windows in your own light, which is the most reliable way to judge it. If you would like to see the wider range first, the showroom is open Monday to Friday." },
      { heading: "West-Facing Light Over Mobile Bay", body: "Fairhope sits on the eastern shore of Mobile Bay, so homes on or near the bay look west, across the water, into the afternoon and evening sun. That is a different problem from the Gulf beaches. The strongest light arrives late in the day, low and straight into the room, often with glare reflected off the bay.\n\nThat shapes which options are worth comparing. Solar and roller shades come up first on water-facing glass, because the openness of the fabric decides the balance between cutting glare and keeping the view. West-facing bedrooms are where room-darkening fabrics earn their place, and motorized shades that run on a schedule can lower themselves before the sun reaches the room." },
      { heading: "Cottages, Porches and Traditional Homes", body: "The older streets around downtown Fairhope are lined with cottages and traditional homes, many with porches, painted trim and divided windows. Newer neighborhoods tend toward larger and taller glass. The two ask for different things.\n\nIn an older home, the treatment should suit the architecture rather than fight it. Plantation shutters give an architectural look with adjustable louvers that fits a traditional facade, and an inside mount keeps original trim on show where the window has the depth for it. In a newer home with tall openings, reach and operation matter more, which is where cordless and motorized options are worth comparing. Either way, custom treatments are made to the measured opening, so an older window that is not quite square still gets a product built for it.", links: [
        { label: "Plantation shutters", href: "/plantation-shutters" },
        { label: "Motorized shades", href: "/motorized-shades" },
      ] },
      { heading: "Custom Curtains and Draperies in Fairhope", body: "Custom draperies and curtains add softness, texture and pattern, from tailored panels to relaxed looks. Fabric, lining, hardware and fullness are coordinated with the rest of the room and chosen around your light and privacy goals, because fabric weight and lining type decide how much light comes through. For a west-facing bedroom that needs to go properly dark, that usually means a lined drapery; in a living room, it may mean a lighter fabric layered over a shade or shutter.\n\nRoman shades bring the same fabric-led look in a tailored form, in light-filtering, privacy and room-darkening configurations with manual or motorized operation. Both can be coordinated with wallpaper when a room is being planned as a whole.", links: [
        { label: "Custom draperies and curtains", href: "/draperies-curtains" },
        { label: "Roman shades", href: "/roman-shades" },
        { label: "Wallpaper and interior design", href: "/wallpaper-interior-design" },
      ] },
      { heading: "Cellular Shades and Room-Darkening Options", body: "Cellular shades use a honeycomb construction that can support a more comfortable-feeling room, which makes them worth a look for rooms that take the full afternoon sun. Light-filtering and room-darkening fabrics are both available, and top-down, bottom-up configurations let you keep privacy at street level while daylight still comes in over the top.\n\nActual room-darkening performance depends on the fabric, how much of the window is covered and how the shade is installed, so we look at the window before recommending one.", links: [
        { label: "Cellular shades", href: "/cellular-honeycomb-shades" },
        { label: "Roller and solar shades", href: "/roller-shades" },
      ] },
      { heading: "Custom Blinds for Fairhope Homes", body: "Custom blinds are available in wood, composite and metal-look materials. Adjustable louvers let you tilt for light direction and privacy, or raise the blind for a clear window. The right material depends on the room, the moisture level and how much maintenance you want, so bathrooms and kitchens are often a different choice from the living areas. Cordless and motorized operating systems may be available for selected blinds, depending on the product and control system.\n\nIf you already have blinds or shades that have stopped working, repair services are available too. We review the product and the problem first, then confirm the scope and fees before any work.", links: [
        { label: "Custom blinds", href: "/blinds" },
        { label: "Window treatment repairs", href: "/window-treatment-repairs" },
      ] },
      { heading: "Booking a Fairhope Consultation", body: "Free in-home consultations are available in Fairhope, along with professional measuring and installation. Custom treatments are made to the measured opening, so accurate measuring is what keeps the finished product fitting the window.\n\nCall 251-206-7319 or use the contact form to arrange a visit. The showroom in Orange Beach is open Monday to Friday and closed at weekends, so plan a showroom trip on a weekday and confirm current hours before you travel." },
    ],
    faqs: [
      { q: "Do you serve Fairhope from Orange Beach?", a: "Yes. Fairhope is a regular service area. Free in-home consultations, professional measuring and installation are all available there, and we bring samples to the consultation so you do not have to make the trip to the showroom." },
      { q: "What works on west-facing windows that look over the bay?", a: "Solar and roller shades are usually compared first, because the openness of the fabric controls the balance between cutting glare and keeping the view. Room-darkening fabrics are common for west-facing bedrooms, and motorized shades on a schedule can close before the late-day sun reaches the room." },
      { q: "Do you make custom curtains and drapes for Fairhope homes?", a: "Yes. Custom draperies, curtains and Roman shades are available, with fabric, lining, hardware and fullness coordinated to the room. Lining type and fabric weight decide how much light comes through, so a lined drapery is the usual choice for a bedroom that needs to go dark." },
      { q: "Are cellular shades available in room-darkening fabrics?", a: "Yes. Cellular shades come in light-filtering and room-darkening options, and top-down, bottom-up configurations are available. How dark the room gets depends on the fabric, the window coverage and the installation." },
      { q: "Can you fit windows in an older Fairhope cottage?", a: "Yes. Every treatment is made to the measured opening, so a window that is out of square or an unusual size gets a product built for it. Where the window has enough depth, an inside mount keeps the original trim visible." },
      { q: "Do you repair blinds and shades in Fairhope?", a: "Repair services are available within our service area, which includes Fairhope. We review the product and the problem first, covering cord replacement, mechanism repair, fabric replacement and hardware adjustments, and confirm the fees and scope before any work. Availability depends on the product and the parts." },
      { q: "When is the showroom open?", a: "Monday to Friday; it is closed at weekends. Contact us before travelling to confirm current hours and consultation availability." },
    ],
  },
  "pensacola-fl": {
    slug: "pensacola-fl",
    title: "Window Blinds & Shades in Pensacola, FL | Sky Window Design",
    meta: "Custom blinds, shades, shutters and draperies for Pensacola, Florida homes and businesses, with free in-home consultation, measuring and installation.",
    canonical: "https://skywindowdesign.com/locations/pensacola-fl",
    area: "Pensacola, FL",
    h1: "Blinds, Shades and Window Treatments in Pensacola, Florida",
    sections: [
      { heading: "Serving Pensacola From the Orange Beach Showroom", body: "Sky Window Design & More is based at 25405 Perdido Beach Blvd., Suite 7A in Orange Beach, Alabama, about 25 miles west of Pensacola across the state line. Pensacola is a regular part of our service area, and free in-home consultations are available there, along with professional measuring and installation.\n\nBecause the showroom is a drive away, most Pensacola projects start at home. We bring samples to the consultation, so you can hold a fabric or louver against your own windows in your own light, which is the most reliable way to judge it. If you would rather see the full range first, the showroom is open Monday to Friday; plan the trip on a weekday and confirm hours before you set out." },
      { heading: "Historic Homes and Older Window Openings", body: "Pensacola has some of the oldest housing on this coast. Neighborhoods such as North Hill and East Hill are full of early twentieth-century houses and bungalows, with tall windows, deep trim and openings that are often no longer perfectly square.\n\nThat is where custom work earns its keep. Every treatment is made to the measured opening, so an out-of-square or unusually tall window gets a product built for it rather than the nearest stock size. Inside or outside mount becomes a real decision: an inside mount keeps original trim on show where the window has enough depth, while an outside mount can cover an opening that is irregular. Plantation shutters are worth comparing in these homes, because their architectural look suits the period, and custom draperies can frame a tall window without hiding the trim.", links: [
        { label: "Plantation shutters", href: "/plantation-shutters" },
        { label: "Custom draperies and curtains", href: "/draperies-curtains" },
      ] },
      { heading: "Bay Light and Florida Humidity", body: "Homes along Pensacola Bay and the city's bayous take reflected light off the water in much the same way beach houses take it off the Gulf. On water-facing glass, solar and roller shades come up first, because the openness of the fabric decides the balance between cutting glare and keeping the view.\n\nAway from the water, the bigger everyday issue is humidity. In bathrooms, kitchens and laundry rooms, the material matters more than the style, so we compare options that suit moisture-prone rooms and the amount of upkeep you want.", links: [
        { label: "Roller and solar shades", href: "/roller-shades" },
      ] },
      { heading: "Custom Window Blinds in Pensacola", body: "Custom blinds are available in wood, composite and metal-look materials. Adjustable louvers let you tilt for light direction and privacy, or raise the blind for a clear window. The right material depends on the room, the moisture level and your maintenance preferences, which is why a Pensacola bathroom and a Pensacola living room often end up with different blinds.\n\nCordless and motorized operating systems may be available for selected blinds, depending on the product and control system. Where a whole house is being done, related colors and louver sizes can keep the rooms consistent even when the material changes.", links: [
        { label: "Custom blinds", href: "/blinds" },
      ] },
      { heading: "Roman Shades, Cellular Shades and Draperies", body: "Roman shades bring fabric and tailored style to the window, in light-filtering, privacy and room-darkening configurations with manual or motorized operation. Cellular shades use a honeycomb construction that can support a more comfortable-feeling room, with top-down, bottom-up options that keep privacy at street level while daylight still comes in. Custom draperies and curtains add softness and pattern, with lining, hardware and fullness coordinated to the room, and can be layered over a shade or blind for added control.\n\nWhat decides the outcome is the same list every time: light control, privacy, fabric, material, operation, maintenance and overall style.", links: [
        { label: "Roman shades", href: "/roman-shades" },
        { label: "Cellular shades", href: "/cellular-honeycomb-shades" },
      ] },
      { heading: "Pensacola Businesses, Rentals and Offices", body: "Our commercial services cover offices, hospitality spaces, restaurants and vacation rentals. In a business setting, the priority is usually a consistent look and dependable light control across many windows or units, with materials chosen for daily use rather than one room at a time." , links: [
        { label: "Commercial window treatments", href: "/commercial-window-treatments" },
      ] },
      { heading: "Planning a Pensacola Project", body: "If you want to narrow things down before anyone visits, the online visualizer lets you explore styles, fabrics and operating options first. Final fabric, color and configuration are confirmed against physical samples at the consultation.\n\nFree in-home consultations are available in Pensacola, along with professional measuring and installation. Call 251-206-7319 or use the contact form to arrange a visit. The showroom is open Monday to Friday and closed at weekends.", links: [
        { label: "Window treatment visualizer", href: "/visualizer" },
      ] },
    ],
    faqs: [
      { q: "Do you serve Pensacola from Alabama?", a: "Yes. Pensacola is a regular service area. The showroom is in Orange Beach, about 25 miles west, and free in-home consultations, professional measuring and installation are all available in Pensacola." },
      { q: "Do I need to visit the showroom in Orange Beach?", a: "No. We bring samples to the in-home consultation, so most Pensacola customers compare options at home. The showroom is open Monday to Friday if you would like to see the wider range in person." },
      { q: "Can you fit blinds or shutters in an older Pensacola home?", a: "Yes. Every treatment is made to the measured opening, so tall, unusual or out-of-square windows get a product built for them. Where the window has enough depth, an inside mount keeps the original trim visible." },
      { q: "What blinds work in a humid bathroom?", a: "Material matters most in moisture-prone rooms. Custom blinds come in wood, composite and metal-look materials, and we compare the options that suit the room and the upkeep you want before recommending one." },
      { q: "Do you work with Pensacola businesses and rentals?", a: "Yes. Our commercial services cover offices, hospitality spaces, restaurants and vacation rentals, with the focus on a consistent look and dependable daily operation across many windows." },
      { q: "Are motorized blinds and shades available in Pensacola?", a: "Motorized options may be available for selected shades, blinds and window-treatment systems. Compatibility depends on the selected product, motor, hub and control platform, so it is confirmed during the consultation rather than assumed." },
    ],
  },
  "gulf-breeze-fl": {
    slug: "gulf-breeze-fl",
    title: "Window Treatments in Gulf Breeze, FL | Sky Window Design",
    meta: "Find custom window treatments in Gulf Breeze, Florida, including shades, blinds, shutters, draperies, motorized options and consultation support.",
    canonical: "https://skywindowdesign.com/locations/gulf-breeze-fl",
    area: "Gulf Breeze, FL",
    h1: "Window Treatments in Gulf Breeze, Florida",
    sections: [
      { heading: "Options for Gulf Breeze, Florida Homes and Businesses", body: "Custom window treatments in Gulf Breeze, Florida, can make a room feel more comfortable, private and finished. Homeowners and businesses can compare shades, blinds, shutters, draperies and motorized options for the way each space is used. Motorization may be available for selected products." },
      { heading: "Light, Privacy and Daily Operation", body: "We help you compare the details that matter, including light control, privacy, fabric, material, operation, maintenance and overall style. Smart-home compatibility depends on the final product and control system." },
      { heading: "Consultation Support for Gulf Breeze, Florida", body: "Consultations are available from the Orange Beach showroom. Schedule a consultation to discuss the room, compare options and confirm the project details. Confirm service availability and travel details before planning a visit." },
    ],
    faqs: [
      { q: "What window treatment options are available?", a: "We offer custom shades, blinds, shutters, draperies, curtains, motorized options, wallpaper and related interior design solutions. Available styles depend on the project and selected product." },
      { q: "Can I schedule a consultation?", a: "Yes. Contact Sky Window Design & More to schedule a consultation. Confirm service availability before planning a visit." },
      { q: "Are motorized options available?", a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform." },
    ],
  },
  "navarre-fl": {
    slug: "navarre-fl",
    title: "Window Treatments in Navarre, FL | Sky Window Design",
    meta: "Find custom window treatments in Navarre, Florida, including shades, blinds, shutters, draperies, motorized options and consultation support.",
    canonical: "https://skywindowdesign.com/locations/navarre-fl",
    area: "Navarre, FL",
    h1: "Window Treatments in Navarre, Florida",
    sections: [
      { heading: "Custom Options for Navarre, Florida Interiors", body: "Custom window treatments in Navarre, Florida, can make a room feel more comfortable, private and finished. Homeowners can compare shades, blinds, shutters, draperies and motorized options for the way each space is used. Motorization may be available for selected products." },
      { heading: "Make Operation Easier", body: "We help you compare the details that matter, including light control, privacy, fabric, material, operation, maintenance and overall style. Compatibility depends on the final product, motor, hub and platform." },
      { heading: "Consultation Support for Navarre, Florida", body: "Consultations are available from the Orange Beach showroom. Schedule a consultation to discuss the room, compare options and confirm the project details. Confirm service availability and travel details before planning a visit." },
    ],
    faqs: [
      { q: "What window treatment options are available?", a: "We offer custom shades, blinds, shutters, draperies, curtains, motorized options, wallpaper and related interior design solutions. Available styles depend on the project and selected product." },
      { q: "Can I schedule a consultation?", a: "Yes. Contact Sky Window Design & More to schedule a consultation. Confirm service availability before planning a visit." },
      { q: "Are motorized options available?", a: "Motorized options may be available for selected shades and window-treatment systems. Compatibility depends on the selected shade, motor, hub and control platform." },
    ],
  },
};
