export interface AppFeature {
  title: string;
  description: string;
}

export interface PolicySection {
  heading: string;
  body: string[];
}

export interface AppItem {
  slug: "speak-anything" | "mysolar-supervisor";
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
  highlights: string[];
  features: AppFeature[];
  privacyPolicy: {
    effectiveDate: string;
    summary: string;
    sections: PolicySection[];
  };
}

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
    slug: "speak-anything",
    name: "Speak Anything",
    tagline: "Online Consultation for Hypertension, Mental Health & Depression",
    shortDescription:
      "We provide online consultation for hypertension, mental health, and depression.",
    fullDescription:
      "Speak Anything is an Android health and wellness consultation application built by Sweet App. It connects users with qualified online consultants for blood pressure (hypertension) guidance, mental health support, and depression care—providing a calm, private, and accessible space to speak openly and receive structured guidance from anywhere.",
    category: "Health & Teleconsultation",
    platform: "Android",
    packageId: "com.sweetapp.speakanything",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sweetapp.speakanything",
    version: "1.4.0",
    accentColor: "emerald",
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
      effectiveDate: "January 1, 2026",
      summary:
        "Speak Anything treats your health and mental wellbeing information with strict confidentiality. We collect only the minimum information required to schedule and deliver online consultations, and we never sell your personal or health data.",
      sections: [
        {
          heading: "1. Information We Collect",
          body: [
            "When you create an account or book a consultation in Speak Anything, we may collect your name, contact details (such as email address or phone number), and appointment preferences.",
            "Information you voluntarily share regarding hypertension readings, mental health concerns, or depression support is used strictly to facilitate your requested consultation.",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "Your data is used exclusively to connect you with online consultants, manage appointment scheduling, send session reminders, and improve app reliability.",
            "We do not use sensitive health or mental wellness conversations for advertising, profiling, or third-party marketing.",
          ],
        },
        {
          heading: "3. Data Confidentiality & Security",
          body: [
            "All communications between the Speak Anything Android app and our servers are encrypted in transit using industry-standard HTTPS/TLS protocols.",
            "Access to consultation records is restricted strictly to authorized personnel and the assigned consultant needed to deliver your service.",
          ],
        },
        {
          heading: "4. Third-Party Sharing",
          body: [
            "Sweet App does not sell, rent, or trade your personal information. Data is shared only with essential infrastructure providers (such as secure cloud hosting) bound by strict confidentiality obligations, or when required by applicable law.",
          ],
        },
        {
          heading: "5. Medical Disclaimer",
          body: [
            "Speak Anything provides online wellness and health consultation support. It is not a substitute for emergency medical services. If you are experiencing a medical emergency or crisis, please contact your local emergency number immediately.",
          ],
        },
        {
          heading: "6. Your Rights & Contact",
          body: [
            "You may request access to, correction of, or deletion of your account and consultation records at any time by contacting sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
  },
  {
    slug: "mysolar-supervisor",
    name: "MySolar Supervisor",
    tagline: "3D Model Presentation for Solar Installation & Service",
    shortDescription:
      "We provide 3D model presentation for solar installation and service.",
    fullDescription:
      "MySolar Supervisor is a specialized Android application developed by Sweet App for solar engineers, supervisors, and installation teams. It enables clear 3D model presentations of solar panel layouts, rooftop mounting structures, shading previews, and ongoing maintenance and service workflows so clients and field teams stay aligned from proposal to commissioning.",
    category: "Solar Engineering & 3D Visualization",
    platform: "Android",
    packageId: "com.sweetapp.mysolarsupervisor",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.sweetapp.mysolarsupervisor",
    version: "2.1.0",
    accentColor: "amber",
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
      effectiveDate: "January 1, 2026",
      summary:
        "MySolar Supervisor respects user and project privacy. Project diagrams, 3D solar models, and service logs are stored securely and used solely to deliver installation presentation and field supervision features.",
      sections: [
        {
          heading: "1. Information We Collect",
          body: [
            "MySolar Supervisor may collect account details (name, business email, role) along with solar project specifications, site photos, and service notes entered by supervisors.",
            "Device camera or storage access, when granted, is used solely to attach installation inspection photos or save 3D presentation assets.",
          ],
        },
        {
          heading: "2. How We Use Project & User Data",
          body: [
            "Collected information is used to render 3D solar installation models, synchronize supervision checklists, maintain service history, and support technical troubleshooting.",
          ],
        },
        {
          heading: "3. Data Storage & Security",
          body: [
            "Project assets and supervision records are protected using encrypted transport and authenticated access controls so only authorized team members can view or update site data.",
          ],
        },
        {
          heading: "4. Third-Party Services",
          body: [
            "We do not sell user or client site data. Essential cloud storage or analytics tools, if enabled, are used strictly to keep the application stable and responsive.",
          ],
        },
        {
          heading: "5. Data Retention & Deletion",
          body: [
            "Supervisors and account owners may request export or deletion of project files and account information at any time by writing to sweetappsmail@gmail.com.",
          ],
        },
      ],
    },
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS_DATA.find((app) => app.slug === slug);
}
