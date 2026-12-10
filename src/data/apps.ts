export interface AppFeature {
  title: string;
  description: string;
}

export interface PolicySection {
  heading: string;
  body: string[];
}

export interface PolicyDocument {
  effectiveDate: string;
  summary: string;
  sections: PolicySection[];
}

export interface AppItem {
  slug: "speakanything" | "mysolarsupervisor";
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  platform: string;
  packageId: string;
  playStoreUrl: string;
  version: string;
  accentColor: "emerald" | "amber";
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  highlights: string[];
  features: AppFeature[];
  privacyPolicy: PolicyDocument;
  refundPolicy: PolicyDocument;
  termsPolicy: PolicyDocument;
}

export interface ShowcaseAppItem {
  id:
    | "my-gaddy"
    | "flysim-drone"
    | "solar-planner"
    | "speak-anything"
    | "sms-blast"
    | "social-media"
    | "mining-marking"
    | "story-book"
    | "daily-expenses"
    | "inventory-billing"
    | "fitness-habit"
    | "more-apps";
  name: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  accentGradient: string;
  badgeClasses: string;
  checkColor: string;
}

export const SHOWCASE_APPS: ShowcaseAppItem[] = [
  {
    id: "my-gaddy",
    name: "My Gaddy Cab Service",
    category: "Mobility & Ride-Hailing",
    tagline: "Cheap & Comfortable Intra-City Cab Service in India",
    description:
      "A city cab booking platform built for India to deliver affordable, comfortable, and dependable local rides. Features fast cab discovery, transparent city fare estimates, live driver-rider GPS tracking, ride status updates, and smooth daily commute management.",
    highlights: [
      "Cheap & comfortable intra-city rides across India",
      "Transparent fare estimation & instant booking",
      "Live driver tracking & seamless trip management",
    ],
    accentGradient: "from-indigo-500 to-blue-600",
    badgeClasses: "border-indigo-200 bg-indigo-50 text-indigo-700",
    checkColor: "text-indigo-600",
  },
  {
    id: "flysim-drone",
    name: "FlySim Drone Algorithm",
    category: "Drone & AI Flight Path",
    tagline: "Custom Boundary Flight, Automated Waypoints & Farm Imaging",
    description:
      "Custom drone flight algorithm support enabling operators to define custom geofence boundaries, automatically generate optimal waypoint flight paths, and capture precision aerial farm imagery with AI-like coverage planning.",
    highlights: [
      "Custom flight boundary & geofence setup",
      "Automated waypoint path generation",
      "AI-style automated farm image capture",
    ],
    accentGradient: "from-sky-500 to-cyan-600",
    badgeClasses: "border-sky-200 bg-sky-50 text-sky-700",
    checkColor: "text-sky-600",
  },
  {
    id: "solar-planner",
    name: "Solar Installation Application",
    category: "Clean-Tech & 3D Modeling",
    tagline: "3D Solar Planner with Month & Time-Wise Shadow Simulation",
    description:
      "An interactive 3D modeling solar planner designed before solar plant installation. Users can create custom 3D rooftop objects and obstacles, inspect accurate month-wise and time-wise shadow movement, and optimize panel placement for maximum yield.",
    highlights: [
      "3D modeling solar plant planner before installation",
      "Month-wise & time-wise shadow analysis",
      "Custom 3D objects & obstacle shadow creation",
    ],
    accentGradient: "from-amber-500 to-orange-600",
    badgeClasses: "border-amber-200 bg-amber-50 text-amber-700",
    checkColor: "text-amber-600",
  },
  {
    id: "speak-anything",
    name: "Speak Anything",
    category: "Teleconsultation Platform",
    tagline: "Stable Audio, Video & Chat Consultation Service",
    description:
      "A reliable consultation application engineered for stable real-time audio calls, clear video sessions, and responsive live chat conversations—delivering dependable 1-on-1 human communication for consultant services.",
    highlights: [
      "Stable real-time audio & video calling",
      "Instant 1-on-1 chat conversation system",
      "Built for high-reliability consultant services",
    ],
    accentGradient: "from-emerald-500 to-teal-600",
    badgeClasses: "border-emerald-200 bg-emerald-50 text-emerald-700",
    checkColor: "text-emerald-600",
  },
  {
    id: "sms-blast",
    name: "SMS Blast",
    category: "Bulk Messaging & Founder Product",
    tagline: "Send Bulk SMS Campaigns in a Single Click",
    description:
      "Created and founded by our team, SMS Blast empowers businesses and organizations to dispatch bulk SMS messages to large recipient lists in a single click—streamlining notifications, alerts, and outreach campaigns.",
    highlights: [
      "Founder-built bulk SMS broadcasting engine",
      "Send bulk SMS to lists in a single click",
      "Fast delivery workflows & contact management",
    ],
    accentGradient: "from-purple-500 to-violet-600",
    badgeClasses: "border-purple-200 bg-purple-50 text-purple-700",
    checkColor: "text-purple-600",
  },
  {
    id: "social-media",
    name: "Social Media Application",
    category: "Social & Community",
    tagline: "Interactive Feeds, Short Reels, Stories & Real-Time Chat",
    description:
      "A modern social networking application featuring photo and short-video feeds, 24-hour stories, live likes and comments, follower graphs, direct messaging, and built-in community moderation controls.",
    highlights: [
      "Photo feeds, short video reels & 24-hour stories",
      "Real-time comments, reactions & direct messaging",
      "Creator profiles, push alerts & moderation tools",
    ],
    accentGradient: "from-fuchsia-500 to-pink-600",
    badgeClasses: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
    checkColor: "text-fuchsia-600",
  },
  {
    id: "mining-marking",
    name: "Mining Marking System",
    category: "Industrial & Geo-Surveying",
    tagline: "GPS Pit Boundaries, Excavation Zones & Site Mapping",
    description:
      "Field-ready mining marking application for plotting pit boundaries, mineral blocks, excavation zones, and haul routes on live GPS maps—helping site engineers monitor progress, safety perimeters, and daily extraction logs.",
    highlights: [
      "GPS pit boundary & excavation zone marking",
      "Haul route plotting & safety perimeter zones",
      "Daily field inspection logs & site surveying",
    ],
    accentGradient: "from-stone-600 to-slate-800",
    badgeClasses: "border-slate-300 bg-slate-100 text-slate-700",
    checkColor: "text-slate-700",
  },
  {
    id: "story-book",
    name: "Story Book Application",
    category: "Publishing & Digital Reading",
    tagline: "Illustrated Digital Stories with Audio Narration & Offline Mode",
    description:
      "An engaging digital story book platform featuring curated illustrated chapters, read-along audio narration, chapter bookmarking, eye-comfort dark reading mode, and offline story libraries for kids and avid readers.",
    highlights: [
      "Illustrated stories with read-along audio narration",
      "Offline reading library & chapter bookmarks",
      "Kid-friendly layout & eye-comfort dark mode",
    ],
    accentGradient: "from-orange-500 to-red-500",
    badgeClasses: "border-orange-200 bg-orange-50 text-orange-700",
    checkColor: "text-orange-600",
  },
  {
    id: "daily-expenses",
    name: "Daily Expenses Tracking",
    category: "Personal Finance & Budgeting",
    tagline: "One-Tap Expense Logs, Budgets & Monthly Analytics",
    description:
      "A fast daily expense and budget management application that lets users record everyday spending and income in seconds, set category budgets, inspect visual monthly charts, and export clean financial summaries.",
    highlights: [
      "One-tap daily spending & income logging",
      "Category budget limits & visual monthly charts",
      "Exportable PDF/CSV summaries & bill reminders",
    ],
    accentGradient: "from-teal-500 to-emerald-600",
    badgeClasses: "border-teal-200 bg-teal-50 text-teal-700",
    checkColor: "text-teal-600",
  },
  {
    id: "inventory-billing",
    name: "Smart Inventory & Billing POS",
    category: "Retail & Business Operations",
    tagline: "Barcode Scanning, Instant Invoicing & Stock Control",
    description:
      "A retail and warehouse management application featuring quick barcode scanning, instant GST/tax invoicing, real-time low-stock alerts, supplier ledger tracking, and daily sales analytics.",
    highlights: [
      "Barcode scanning & instant customer invoicing",
      "Live stock level alerts & supplier ledgers",
      "Daily sales, tax & profit reporting dashboard",
    ],
    accentGradient: "from-blue-600 to-indigo-700",
    badgeClasses: "border-blue-200 bg-blue-50 text-blue-700",
    checkColor: "text-blue-600",
  },
  {
    id: "fitness-habit",
    name: "Fitness & Habit Tracker",
    category: "Health & Lifestyle",
    tagline: "Daily Workout Logs, Hydration Alerts & Goal Streaks",
    description:
      "A personal wellness and habit-building application with customizable workout routines, daily hydration and step reminders, streak calendars, and visual weekly progress tracking.",
    highlights: [
      "Custom workout routines & daily activity logs",
      "Smart water intake & habit streak reminders",
      "Visual weekly & monthly goal progress charts",
    ],
    accentGradient: "from-lime-500 to-green-600",
    badgeClasses: "border-lime-200 bg-lime-50 text-lime-700",
    checkColor: "text-green-600",
  },
  {
    id: "more-apps",
    name: "E-Commerce, Maps & Safety Apps",
    category: "Custom Mobile & Geo Solutions",
    tagline: "Storefronts, Google Maps, Live Location Tracking & Safety",
    description:
      "Many more tailored applications built across e-commerce shopping platforms, Google Maps route & place integrations, real-time GPS location tracking, and personal or fleet safety alert features.",
    highlights: [
      "Custom e-commerce & order-flow mobile apps",
      "Google Maps integration & live location tracking",
      "Built-in SOS alerts & safety monitoring features",
    ],
    accentGradient: "from-rose-500 to-pink-600",
    badgeClasses: "border-rose-200 bg-rose-50 text-rose-700",
    checkColor: "text-rose-600",
  },
];

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sweetapp.studio";

export const COMPANY_INFO = {
  name: "Sweet App",
  tagline: "Android App & Website Development Studio",
  description:
    "Sweet App designs and engineers dependable Android applications and modern websites—combining thoughtful user experience, domain-focused functionality, and privacy-first architecture.",
  email: "sweetappsmail@gmail.com",
  supportEmail: "sweetappsmail@gmail.com",
  privacyEmail: "sweetappsmail@gmail.com",
  address: "Sweet App Digital Studio • Remote-First Engineering Team",
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM",
  services: [
    {
      id: "android",
      title: "Android App Development",
      summary:
        "End-to-end native and modern Android applications built for Google Play Store reliability, smooth UX, and strict privacy compliance.",
      bullets: [
        "Custom Android apps tailored to healthcare, clean-tech, and business workflows",
        "Google Play Store packaging, policy compliance, and release management",
        "Offline-capable architecture, fast startup, and responsive mobile UI",
      ],
    },
    {
      id: "website",
      title: "Website Design & Engineering",
      summary:
        "Fast, accessible, SEO-ready websites and web portals built with Next.js, React, and modern design systems.",
      bullets: [
        "Company websites, product showcases, and service portals",
        "Responsive layouts engineered for mobile, tablet, and desktop",
        "Clean performance optimization, structured metadata, and scalable code",
      ],
    },
  ],
};

export const APPS_DATA: AppItem[] = [
  {
    slug: "speakanything",
    name: "Speak Anything",
    tagline: "Online Consultation for Hypertension, Mental Health & Depression",
    shortDescription:
      "We provide online consultation for hypertension, mental health, and depression.",
    fullDescription:
      "Speak Anything is an Android health and wellness consultation application built by Sweet App. It connects users with qualified online consultants for blood pressure (hypertension) guidance, mental health support, and depression care—providing a calm, private, and accessible space to speak openly and receive structured guidance from anywhere.",
    category: "Health & Teleconsultation",
    platform: "Android",
    packageId: "com.sweetapps.talkme",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sweetapps.talkme",
    version: "1.4.0",
    accentColor: "emerald",
    seo: {
      title: "Speak Anything — Online Hypertension, Mental Health & Depression Consultation App",
      description:
        "Speak Anything by Sweet App provides private online consultation for hypertension, mental health, and depression on Android. View app details, Play Store link, privacy policy, and refund policy.",
      keywords: [
        "Speak Anything",
        "Sweet App",
        "online consultation",
        "hypertension consultation app",
        "mental health app",
        "depression support Android app",
      ],
    },
    highlights: [
      "Private 1-on-1 online consultations",
      "Specialized support for hypertension & blood pressure care",
      "Compassionate mental health & depression counseling",
    ],
    features: [
      {
        title: "Hypertension Guidance",
        description:
          "Track blood pressure concerns and discuss lifestyle, stress, and care plans with experienced online consultants.",
      },
      {
        title: "Mental Health & Depression Support",
        description:
          "Access confidential sessions focused on emotional wellbeing, anxiety management, and depression support.",
      },
      {
        title: "Easy Appointment Booking",
        description:
          "Schedule online consultations at convenient times with clear reminders and session history.",
      },
      {
        title: "Private & Secure Communication",
        description:
          "Designed with strict confidentiality so you can speak freely in a safe, judgment-free environment.",
      },
    ],
    privacyPolicy: {
      effectiveDate: "January 2026",
      summary:
        "Transparency is our priority. Read our complete policy to understand how we protect you and your data.",
      sections: [
        {
          heading: "1. Privacy Policy — We Do NOT Save Your Data",
          body: [
            "Speak Anything Android app never saves your device information, messages, contacts, location, or any other personal data on any server. Your device stays your device — we don't track it, store it, or share it.",
          ],
        },
        {
          heading: "2. What We Don't Collect",
          body: [
            "• Device information (model, IMEI, hardware details)",
            "• Your messages or chat history on your device",
            "• Contact list or address book",
            "• GPS location or location history",
            "• Photos, videos, or media files",
            "• Browser history or app usage data",
          ],
        },
        {
          heading: "3. Data Protection & Safety — Your Responsibility During Consultations",
          body: [
            "Important Warning: Our consultants will never ask for any personal details or financial information. If a consultant asks for such details during your consultancy or therapy session, please share only relevant information — never share everything.",
            "User Responsibility: In case of any privacy leak, the user will be responsible for sharing the details. The company never shares your details with any consultant or any third party. You are in full control of what you choose to share during your session.",
            "Safety Guidelines:",
            "• Never share bank account or credit card details",
            "• Do not share OTPs, passwords, or PINs",
            "• Avoid sharing your full address or identity documents",
            "• Share only information relevant to your consultation",
            "• Report any consultant who asks for personal/financial details",
          ],
        },
        {
          heading: "4. Conversation Policy — How We Handle Your Conversations",
          body: [
            "Conversation Storage & Monitoring: Conversations will be saved on the server for company monitoring purposes only. This is to ensure the quality of service and safety of our users. These conversations will never be shared with anyone — not even with the consultant or any third party.",
            "Auto-Deletion: All conversation records are automatically deleted after 30 days from the server. No permanent record is kept.",
            "No Third-Party Access: Conversations are never shared with consultants, advertisers, or any third-party services.",
          ],
        },
        {
          heading: "5. Refund Policy",
          body: [
            "Eligible for Disconnect: In case of a technical issue or bad consultant behaviour, you can disconnect the conversation within one minute. The service charge will not be applied if you disconnect promptly.",
            "Refund Request Rejection: If the conversation goes on for a longer duration and then you want to complain about the consultant or ask for a refund, the request will be rejected. Please disconnect immediately whenever you feel low or less interested in the conversation. Do not continue a session you are unhappy with.",
            "Google Play Refund Warning: In case of a Google Play refund request, if the user has already used the service, the consumed balance will be deducted and may result in a negative wallet balance. Please make sure to recharge your wallet before using any service to avoid negative balance issues.",
            "Key Takeaway: Disconnect immediately if you're not satisfied with the service. Don't continue a session hoping for a refund later. The sooner you disconnect (within 1 minute), the better your chances of avoiding charges.",
          ],
        },
        {
          heading: "6. Defaulter Policy (Negative Balance & Account Restrictions)",
          body: [
            "Defaulter User Warning: In case of a negative balance or negative wallet amount, the user will be marked as a defaulter. Additionally, the user's device will also be flagged, meaning no other person can use the same device for our services.",
            "Consequences of Being a Defaulter:",
            "• Your account will be permanently suspended",
            "• Your device will be blocked from creating new accounts",
            "• No other user can use the same device for Speak Anything services",
            "• Outstanding negative balance must be cleared to restore access",
            "How to Avoid Becoming a Defaulter:",
            "• Always recharge your wallet before using any service",
            "• Recharge the wallet before deleting or logging out of your profile",
            "• Never leave your wallet with a negative balance",
            "• Monitor your wallet balance during long sessions",
          ],
        },
        {
          heading: "7. Terms & Conditions",
          body: [
            "1. Acceptance of Terms: By downloading and using the Speak Anything app, you agree to be bound by these Terms & Conditions, Privacy Policy, Refund Policy, and Defaulter Policy as outlined on this page.",
            "2. Service Description: Speak Anything provides one-to-one human consultancy and therapy services via chat and call. All consultants are real human beings — 0% AI is used in any conversation.",
            "3. User Responsibility: Users are responsible for maintaining sufficient wallet balance before initiating any service. Users must not share sensitive personal or financial information with consultants beyond what is relevant to the consultation.",
            "4. Consultant Conduct: Consultants are prohibited from asking for personal details, financial information, or any data beyond the scope of the consultation. Report any violation immediately.",
            "5. Service Charges: Service charges are deducted from the user's in-app wallet. Charges apply per session based on duration. Users must maintain a positive wallet balance at all times.",
            "6. Account Termination: Speak Anything reserves the right to terminate or suspend accounts that violate these terms, maintain negative balances, or engage in abusive behaviour toward consultants.",
            "7. Limitation of Liability: Speak Anything is a platform that connects users with human consultants. The company is not liable for any advice given by consultants. Speak Anything is not a substitute for professional medical or psychological treatment.",
            "8. Changes to Terms: Speak Anything reserves the right to modify these terms at any time. Users will be notified of significant changes through the app. Continued use of the service constitutes acceptance of updated terms.",
          ],
        },
        {
          heading: "8. Have Questions About Our Policies?",
          body: [
            "If you have any questions or concerns regarding our Privacy Policy, Terms & Conditions, or Refund Policy, please don't hesitate to contact us at support@speakanything.com or sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
    refundPolicy: {
      effectiveDate: "January 2026",
      summary:
        "Understand our consultation disconnect rules, Google Play refund terms, and wallet defaulter policy for Speak Anything.",
      sections: [
        {
          heading: "1. Eligible for Disconnect",
          body: [
            "In case of a technical issue or bad consultant behaviour, you can disconnect the conversation within one minute. The service charge will not be applied if you disconnect promptly.",
          ],
        },
        {
          heading: "2. Refund Request Rejection",
          body: [
            "If the conversation goes on for a longer duration and then you want to complain about the consultant or ask for a refund, the request will be rejected. Please disconnect immediately whenever you feel low or less interested in the conversation. Do not continue a session you are unhappy with.",
          ],
        },
        {
          heading: "3. Google Play Refund Warning",
          body: [
            "In case of a Google Play refund request, if the user has already used the service, the consumed balance will be deducted and may result in a negative wallet balance. Please make sure to recharge your wallet before using any service to avoid negative balance issues.",
          ],
        },
        {
          heading: "4. Key Takeaway",
          body: [
            "Disconnect immediately if you're not satisfied with the service. Don't continue a session hoping for a refund later. The sooner you disconnect (within 1 minute), the better your chances of avoiding charges.",
          ],
        },
        {
          heading: "5. Defaulter Policy (Negative Balance & Account Restrictions)",
          body: [
            "Defaulter User Warning: In case of a negative balance or negative wallet amount, the user will be marked as a defaulter. Additionally, the user's device will also be flagged, meaning no other person can use the same device for our services.",
            "Consequences of Being a Defaulter:",
            "• Your account will be permanently suspended",
            "• Your device will be blocked from creating new accounts",
            "• No other user can use the same device for Speak Anything services",
            "• Outstanding negative balance must be cleared to restore access",
            "How to Avoid Becoming a Defaulter:",
            "• Always recharge your wallet before using any service",
            "• Recharge the wallet before deleting or logging out of your profile",
            "• Never leave your wallet with a negative balance",
            "• Monitor your wallet balance during long sessions",
          ],
        },
      ],
    },
    termsPolicy: {
      effectiveDate: "January 2026",
      summary:
        "General terms for using Speak Anything one-to-one human consultancy and therapy services.",
      sections: [
        {
          heading: "1. Acceptance of Terms",
          body: [
            "By downloading and using the Speak Anything app, you agree to be bound by these Terms & Conditions, Privacy Policy, Refund Policy, and Defaulter Policy as outlined on this page.",
          ],
        },
        {
          heading: "2. Service Description",
          body: [
            "Speak Anything provides one-to-one human consultancy and therapy services via chat and call. All consultants are real human beings — 0% AI is used in any conversation.",
          ],
        },
        {
          heading: "3. User Responsibility",
          body: [
            "Users are responsible for maintaining sufficient wallet balance before initiating any service. Users must not share sensitive personal or financial information with consultants beyond what is relevant to the consultation.",
          ],
        },
        {
          heading: "4. Consultant Conduct",
          body: [
            "Consultants are prohibited from asking for personal details, financial information, or any data beyond the scope of the consultation. Report any violation immediately.",
          ],
        },
        {
          heading: "5. Service Charges",
          body: [
            "Service charges are deducted from the user's in-app wallet. Charges apply per session based on duration. Users must maintain a positive wallet balance at all times.",
          ],
        },
        {
          heading: "6. Account Termination",
          body: [
            "Speak Anything reserves the right to terminate or suspend accounts that violate these terms, maintain negative balances, or engage in abusive behaviour toward consultants.",
          ],
        },
        {
          heading: "7. Limitation of Liability",
          body: [
            "Speak Anything is a platform that connects users with human consultants. The company is not liable for any advice given by consultants. Speak Anything is not a substitute for professional medical or psychological treatment.",
          ],
        },
        {
          heading: "8. Changes to Terms",
          body: [
            "Speak Anything reserves the right to modify these terms at any time. Users will be notified of significant changes through the app. Continued use of the service constitutes acceptance of updated terms.",
            "For any questions regarding these terms, contact support@speakanything.com or sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
  },
  {
    slug: "mysolarsupervisor",
    name: "MySolar Supervisor",
    tagline: "3D Model Presentation for Solar Installation & Service",
    shortDescription:
      "We provide 3D model presentation for solar installation and service.",
    fullDescription:
      "MySolar Supervisor is a specialized Android application developed by Sweet App for solar engineers, supervisors, and installation teams. It enables clear 3D model presentations of solar panel layouts, rooftop mounting structures, shading previews, and ongoing maintenance and service workflows so clients and field teams stay aligned from proposal to commissioning.",
    category: "Solar Engineering & 3D Visualization",
    platform: "Android",
    packageId: "com.sweetapps.mysolarsupervisor",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sweetapps.mysolarsupervisor",
    version: "2.1.0",
    accentColor: "amber",
    seo: {
      title: "MySolar Supervisor — 3D Model Solar Installation & Service Android App",
      description:
        "MySolar Supervisor by Sweet App provides interactive 3D model presentations for solar installation and service management on Android. View app details, privacy policy, and refund policy.",
      keywords: [
        "MySolar Supervisor",
        "Sweet App",
        "3D solar model presentation",
        "solar installation app",
        "solar service supervisor Android",
      ],
    },
    highlights: [
      "Interactive 3D solar rooftop & panel presentations",
      "Structured solar installation supervision checklists",
      "Post-installation service & maintenance tracking",
    ],
    features: [
      {
        title: "3D Solar Model Presentation",
        description:
          "Present interactive 3D views of solar panel arrays, inverter placements, and mounting geometry directly to customers.",
      },
      {
        title: "Installation Workflow Supervision",
        description:
          "Monitor site readiness, panel alignment, wiring verification, and safety sign-offs in one mobile workspace.",
      },
      {
        title: "Service & Maintenance Logs",
        description:
          "Track periodic cleaning, inverter inspections, and field service requests with organized site records.",
      },
      {
        title: "Client-Ready Project Overviews",
        description:
          "Bridge technical solar engineering and clear visual storytelling so homeowners and businesses understand every detail.",
      },
    ],
    privacyPolicy: {
      effectiveDate: "May 8, 2026",
      summary:
        'Welcome to My Solar Supervisor ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information when you use our website or mobile application.',
      sections: [
        {
          heading: "1. Introduction",
          body: [
            'Welcome to My Solar Supervisor ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information when you use our website or mobile application.',
          ],
        },
        {
          heading: "2. Information We Collect",
          body: [
            "During your use of our app and website, we may collect the following types of information:",
            "• Personal Information: Name, email address, phone number, and address necessary to schedule and manage your solar installation.",
            "• Installation Data: Details regarding your solar installation location, system preferences, and any special service requests.",
            "• Service Usage Information: Data about your interactions with the app, including service requests, scheduling, and history of completed tasks.",
            "• Payment Information: Payment details required for processing your solar installation or maintenance services.",
            "All information collected is strictly used for providing and improving our services and is stored securely on our servers.",
          ],
        },
        {
          heading: "3. How We Use Your Information",
          body: [
            "Your personal data is used exclusively for the purpose of providing our solar-related services, including:",
            "• Scheduling and managing solar installation appointments.",
            "• Processing service requests such as solar plate washing, maintenance, and inspections.",
            "• Communicating with you regarding service updates, notifications, and support.",
            "• Calculating and informing you of the cost of additional services or add-ons requested through the app.",
            "• Finalizing payment terms and installation agreements for requested services.",
            "Each additional service requested may increase the total cost. Any add-on services requested after the initial agreement may result in a revised cost.",
          ],
        },
        {
          heading: "4. Data Security",
          body: [
            "We prioritize the security of your personal information. Measures include storing data securely on our servers with encryption, access controls, and limiting access to authorized personnel responsible for providing services.",
            "We implement industry-standard security practices to protect against unauthorized access, misuse, or loss of data. Your personal data will never be sold, shared, or rented to third parties; it is used solely to provide the services you request.",
          ],
        },
        {
          heading: "5. Refund and Transaction Policy",
          body: [
            "We understand that unforeseen circumstances may arise. Our policies are as follows:",
            "• Refunds will be considered only if the service is not provided.",
            "• If the customer is not available on-site at the scheduled time, no refund will be issued.",
            "• In case of transaction issues, payments will be refunded within 15–30 days.",
            "• Any updates regarding refunds or transaction issues will be communicated via the app or by email at support@mysolarsupervisor.com.",
          ],
        },
        {
          heading: "6. Service Limitations",
          body: [
            "• Solar plate washing and other optional services may be available only in selected locations. Availability must be confirmed before payment.",
            "• All costs for additional services are transparent and communicated upfront.",
            "• Any modifications or additional service requests after the initial agreement may increase the cost of installation.",
          ],
        },
        {
          heading: "7. User Rights",
          body: [
            "You have the right to:",
            "• Access the personal information we hold about you.",
            "• Request corrections to any inaccurate or outdated information.",
            "• Request deletion of your personal data, subject to legal or contractual obligations.",
            "• Contact our support team to exercise your privacy rights.",
          ],
        },
        {
          heading: "8. Updates to Policy",
          body: [
            "We may update this Privacy Policy periodically to reflect changes in our services, legal obligations, or technology. The revised Privacy Policy will be posted with an updated effective date. We encourage you to review this policy regularly.",
          ],
        },
        {
          heading: "9. Contact Information",
          body: [
            "If you have questions or concerns about this Privacy Policy, please contact us:",
            "SK INFRA — 61A Vinayak Vihar, Jhotwara, Jaipur, Rajasthan, India",
            "Email: support@mysolarsupervisor.com | Phone: +91 91061 23142",
          ],
        },
      ],
    },
    refundPolicy: {
      effectiveDate: "May 8, 2026",
      summary:
        "Refund and Transaction Policy for My Solar Supervisor installation, solar plate washing, and maintenance services.",
      sections: [
        {
          heading: "1. Refund Eligibility",
          body: [
            "Refunds will be considered only if the scheduled service is not provided.",
            "If the customer is not available on-site at the scheduled time, no refund will be issued.",
          ],
        },
        {
          heading: "2. Transaction Issues & Refund Timeline",
          body: [
            "In case of transaction issues, payments will be refunded within 15–30 days.",
            "Any updates regarding refunds or transaction issues will be communicated via the app or by email at support@mysolarsupervisor.com.",
          ],
        },
        {
          heading: "3. Service Availability & Additional Costs",
          body: [
            "Solar plate washing and other optional services may be available only in selected locations, and availability must be confirmed before payment.",
            "All costs for additional services are communicated upfront. Any modifications or add-on service requests after the initial agreement may increase the total cost of installation.",
          ],
        },
        {
          heading: "4. Contact for Refund Support",
          body: [
            "For refund or transaction questions, contact support@mysolarsupervisor.com or sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
    termsPolicy: {
      effectiveDate: "January 1, 2026",
      summary:
        "These Terms and Conditions govern your use of MySolar Supervisor for 3D solar model presentations, site supervision, and maintenance tracking.",
      sections: [
        {
          heading: "1. License & Permitted Use",
          body: [
            "Sweet App grants authorized users a non-exclusive, non-transferable license to use MySolar Supervisor for solar installation presentations and field supervision.",
          ],
        },
        {
          heading: "2. Engineering Verification",
          body: [
            "3D models and layout presentations in MySolar Supervisor support client visualization and site coordination. Final structural, electrical, and safety sign-offs must follow certified local engineering codes.",
          ],
        },
        {
          heading: "3. Account & Content Ownership",
          body: [
            "You retain ownership of the site photos, project records, and client specifications you upload. Sweet App retains rights to the application software and 3D rendering platform.",
          ],
        },
        {
          heading: "4. Contact",
          body: [
            "For questions regarding MySolar Supervisor terms, please write to sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS_DATA.find((app) => app.slug === slug);
}
