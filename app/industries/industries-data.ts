export interface IndustrySolution {
  heading: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  cardLabel: string;
  icon: string;
  activeIcon: string;
  mobileIcon: string;
  mobileHoverIcon: string;
  image: string;
  imageAlt: string;
  summary: string;
  solutions: IndustrySolution[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "education",
    title: "Education",
    cardLabel: "Education",
    icon: "/images/industries/education.png",
    activeIcon: "/images/industries/education-white.png",
    mobileIcon: "/images/industries/education-purple.png",
    mobileHoverIcon: "/images/industries/education-pw.png",
    image:
      "/images/industries/group-young-multiethnic-business-people-working-communicating-together-creative-office.jpg",
    imageAlt: "Students and faculty collaborating on campus digital workflows",
    summary:
      "We help educational institutions modernize campus operations, simplify administrative services, and create more connected experiences for students, faculty, and staff.",
    solutions: [
      {
        heading: "Modernize Educational Technology:",
        description:
          "Streamline IT services and build a scalable foundation for digital innovation.",
      },
      {
        heading: "Enhance the Student Experience:",
        description:
          "Simplify access to campus services through self-service and automated workflows.",
      },
      {
        heading: "Empower Faculty and Staff:",
        description:
          "Reduce administrative effort so teams can focus on teaching, research, and student support.",
      },
      {
        heading: "Strengthen Security and Governance:",
        description:
          "Improve visibility into technology assets, security processes, and institutional risks.",
      },
    ],
  },
  {
    id: "financial-services",
    title: "Financial Services",
    cardLabel: "Financial\nServices",
    icon: "/images/industries/finance.png",
    activeIcon: "/images/industries/finance-white.png",
    mobileIcon: "/images/industries/finance-purple.png",
    mobileHoverIcon: "/images/industries/finance-pw.png",
    image: "/images/industries/finance.jpg",
    imageAlt: "Financial services digital operations and analytics",
    summary:
      "We help financial institutions improve operational efficiency, connect business functions, and strengthen risk management while delivering better customer and employee experiences.",
    solutions: [
      {
        heading: "Streamline Financial Operations:",
        description:
          "Automate workflows, standardize service delivery, and improve operational efficiency.",
      },
      {
        heading: "Enhance Customer and Employee Experiences:",
        description:
          "Simplify access to support through digital workflows and AI-assisted services.",
      },
      {
        heading: "Strengthen Risk and Compliance:",
        description:
          "Improve risk visibility, streamline controls, and simplify audit processes.",
      },
      {
        heading: "Protect Critical Business Services:",
        description:
          "Strengthen security coordination, asset visibility, and operational resilience.",
      },
      {
        heading: "Enable Data-Driven Decisions:",
        description:
          "Use workflow insights and performance analytics to identify bottlenecks and improve outcomes.",
      },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare and Life Sciences",
    cardLabel: "Healthcare and\nLife Sciences",
    icon: "/images/industries/healthcare.png",
    activeIcon: "/images/industries/health-care-white.png",
    mobileIcon: "/images/industries/health-purple.png",
    mobileHoverIcon: "/images/industries/health-pw.png",
    image: "/images/industries/old-patient-suffering-from-parkinson.jpg",
    imageAlt: "Healthcare professional supporting patient care",
    summary:
      "We help healthcare and life sciences organizations connect internal services, simplify administrative processes, and support secure, compliant operations.",
    solutions: [
      {
        heading: "Enhance Patient and Member Experiences:",
        description:
          "Simplify service access through digital portals, self-service, and coordinated support.",
      },
      {
        heading: "Improve Operational Efficiency:",
        description:
          "Automate administrative workflows and connect teams to reduce delays.",
      },
      {
        heading: "Empower Healthcare Professionals:",
        description:
          "Streamline onboarding, IT support, and workplace services so teams can focus onhigher-value work.",
      },
      {
        heading: "Strengthen Compliance and Security:",
        description:
          "Improve risk management, audit readiness, and security operations.",
      },
      {
        heading: "Accelerate Digital Transformation:",
        description:
          "Connect people, processes, and technology to support evolving operational needs.",
      },
    ],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    cardLabel: "Manufacturing",
    icon: "/images/industries/manufacturing.png",
    activeIcon: "/images/industries/manufacturing-white.png",
    mobileIcon: "/images/industries/manufacturing-purple.png",
    mobileHoverIcon: "/images/industries/manufacturing-pw.png",
    image:
      "/images/industries/scientist-working-with-particle-accelerator-equipment-laboratory.jpg",
    imageAlt: "High-tech manufacturing and industrial engineering facility",
    summary:
      "We help manufacturers connect business and IT operations, improve asset visibility, and strengthen workforce productivity and operational resilience.",
    solutions: [
      {
        heading: "Modernize Manufacturing Operations:",
        description:
          "Connect workflows and standardize processes across business and IT.",
      },
      {
        heading: "Improve Asset Performance and Service Delivery:",
        description:
          "Strengthen asset lifecycle management and coordinate maintenance-related workflows.",
      },
      {
        heading: "Increase Workforce Productivity:",
        description:
          "Automate service requests and reduce administrative work across teams.",
      },
      {
        heading: "Strengthen Operational Resilience:",
        description:
          "Improve incident coordination, risk visibility, and change management.",
      },
      {
        heading: "Enable Data-Driven Improvement:",
        description:
          "Use operational insights to identify inefficiencies and guide process improvements.",
      },
    ],
  },
  {
    id: "retail",
    title: "Retail",
    cardLabel: "Retail",
    icon: "/images/industries/retail.png",
    activeIcon: "/images/industries/retail-white.png",
    mobileIcon: "/images/industries/retail-purple.png",
    mobileHoverIcon: "/images/industries/retail-pw.png",
    image:
      "/images/industries/african-american-employee-preparing-bag-with-purchase-elderly-client-modern-boutique-fashionable-woman-buying-stylish-casual-wear-store-making-electronic-payment-pos-terminal.jpg",
    imageAlt: "Retail associate assisting customer at point of sale",
    summary:
      "We help retailers deliver connected customer and employee experiences, streamline distributed operations, and improve visibility across stores and corporate teams.",
    solutions: [
      {
        heading: "Accelerate Digital Transformation:",
        description:
          "Modernize workflows and connect business operations to improve agility.",
      },
      {
        heading: "Improve Business Agility:",
        description:
          "Automate repetitive activities and strengthen coordination across teams.",
      },
      {
        heading: "Connect Customer and Employee Experiences:",
        description:
          "Simplify service access through digital workflows, self-service, and AI-assisted support.",
      },
      {
        heading: "Optimize Store and Corporate Operations:",
        description:
          "Streamline onboarding, facilities requests, and technology support.",
      },
      {
        heading: "Strengthen Security and Compliance:",
        description:
          "Improve visibility into operational risks, security incidents, and compliance activities.",
      },
    ],
  },
  {
    id: "service-providers",
    title: "Service Providers",
    cardLabel: "Service\nProviders",
    icon: "/images/industries/service-provider.png",
    activeIcon: "/images/industries/service-providers-white.png",
    mobileIcon: "/images/industries/service-providers-purple.png",
    mobileHoverIcon: "/images/industries/service-providers-pw.png",
    image:
      "/images/industries/call-center-senior-manager-providing-guidance-intern.jpg",
    imageAlt: "Service provider team collaborating on client delivery",
    summary:
      "We help managed service providers and service-based organizations standardize service delivery, scale operations, and improve visibility across customers, contracts, and workflows.",
    solutions: [
      {
        heading: "Build a Scalable Service Delivery Platform:",
        description:
          "Standardize service definitions and establish consistent delivery practices.",
      },
      {
        heading: "Improve Multi-Client Service Management:",
        description:
          "Support customer-specific workflows, access controls, and reporting.",
      },
      {
        heading: "Automate Service Operations:",
        description:
          "Reduce manual effort and maintain consistent service delivery as the business grows.",
      },
      {
        heading: "Streamline Contract-to-Billing Workflows:",
        description:
          "Connect contracts, service delivery, approvals, and billing-related processes.",
      },
      {
        heading: "Increase Productivity and Profitability:",
        description:
          "Use automation, AI-assisted workflows, and analytics to reduce repetitive work.",
      },
      {
        heading: "Strengthen Security and Governance:",
        description:
          "Improve access management, operational oversight, and compliance processes.",
      },
    ],
  },
  {
    id: "telecom-media-tech",
    title: "Telecom, Media & Technology",
    cardLabel: "Telecom, Media\n& Technology",
    icon: "/images/industries/telecom.png",
    activeIcon: "/images/industries/telecom-white.png",
    mobileIcon: "/images/industries/telecom-purple.png",
    mobileHoverIcon: "/images/industries/telecom-pw.png",
    image:
      "/images/industries/server-hub-it-specialist-monitoring-systems-doing-tech-support.jpg",
    imageAlt: "Technology specialist monitoring telecom and server infrastructure",
    summary:
      "We help telecom, media, and technology organizations manage complex service environments, improve operational performance, and connect workflows across IT, network, and customer services.",
    solutions: [
      {
        heading: "Modernize IT and Service Infrastructure:",
        description:
          "Improve visibility and standardize operations through connected workflows.",
      },
      {
        heading: "Improve Service Visibility and Performance:",
        description:
          "Strengthen configuration data, map service dependencies, and coordinate incident and change management.",
      },
      {
        heading: "Adapt to Market Dynamics:",
        description:
          "Use automation, analytics, and AI-enabled workflows to improve service delivery.",
      },
      {
        heading: "Strengthen Security and Operational Resilience:",
        description:
          "Connect security, risk, and IT service workflows for better incident coordination.",
      },
      {
        heading: "Empower the Workforce:",
        description:
          "Simplify employee support and automate repetitive tasks across teams.",
      },
      {
        heading: "Optimize Service Delivery and Financial Operations:",
        description:
          "Connect customer service, contracts, and billing-related workflows to improve efficiency and visibility.",
      },
    ],
  },
  {
    id: "energy-utilities",
    title: "Energy & Utilities",
    cardLabel: "Energy &\nUtilities",
    icon: "/images/industries/energy.png",
    activeIcon: "/images/industries/energy-White.png",
    mobileIcon: "/images/industries/energy-purple.png",
    mobileHoverIcon: "/images/industries/energy-pw.png",
    image:
      "/images/industries/row-wind-turbines-with-mountains-background.jpg",
    imageAlt: "Renewable wind energy turbines across mountain landscape",
    summary:
      "We help energy and utility organizations modernize complex operations, improve asset visibility, and strengthen service reliability through connected ServiceNow workflows.",
    solutions: [
      {
        heading: "Improve Grid Reliability and Resilience:",
        description:
          "Strengthen operational visibility, identify potential disruptions, and streamline incident responses to support reliable energy delivery.",
      },
      {
        heading: "Simplify Regulatory Compliance:",
        description:
          "Automate compliance with workflows, centralize reporting, and improve visibility into regulatory obligations and governance processes.",
      },
      {
        heading: "Optimize Asset Performance:",
        description:
          "Gain better control over asset lifecycles, streamline maintenance workflows, reduce unplanned downtime, and maximize asset value.",
      },
      {
        heading: "Enhance Customer and Employee Experiences:",
        description:
          "Simplify service requests, enable self-service, and connect support workflows to deliver more responsive experiences.",
      },
      {
        heading: "Strengthen Operational Visibility:",
        description:
          "Connect data and workflows across enterprise and operational environments to support informed decisions and more coordinated operations.",
      },
      {
        heading: "Enable Intelligent Operations:",
        description:
          "Leverage automation and AI-powered insights to reduce manual effort, identify operational risks, and improve decision-making.",
      },
    ],
  },
];
