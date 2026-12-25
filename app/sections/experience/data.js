export const experienceItems = [
  {
    role: 'Frontend Developer Intern',
    company: 'Onlybees Pvt. Ltd.',
    companyImg: '/company-images/onlybees_logo.webp',
    intro: 'Contributed to a Meghalaya Government-sponsored D2C platform from MVP to production, reaching 2,000+ users and 1,000+ bookings in its first month.',
    hideLastDetailOnMobile: true,
    period: 'Feb, 2026 — Jun, 2026',
    details: [
      'Built the ordering and booking flow end to end, adding order locking to prevent overselling under concurrent demand.',
      'Integrated payment gateway workflows, location polling, and support ticketing into production.',
      'Developed REST APIs and business logic in NestJS, TypeScript, Prisma, and PostgreSQL, powering booking, checkout, and support flows.',
      'Built custom CRM workflows for sensitive KYC data, with role-based access control, authentication, and verification flows.',
      'Cut landing page load time by 107 ms and removed redundant API calls using TanStack Query caching, background refetching, and query invalidation.',
      'Built reusable Next.js and Tailwind CSS components for browsing, ordering, and payment interfaces, used across multiple application modules.'
    ],
    techstack: [
      { name: 'Next.js', icon: '/icons-tech/nextjs.svg' },
      { name: 'React.js', icon: '/icons-tech/react.svg' },
      { name: 'TypeScript', icon: '/icons-tech/typescript.svg' },
      { name: 'NestJS', icon: '/icons-tech/nestjs.svg' },
      { name: 'PostgreSQL', icon: '/icons-tech/postgresql.svg' },
      { name: 'Prisma', icon: '/icons-tech/prisma.svg' },
      { name: 'TanStack Query', icon: '/icons-tech/reactquery.svg' },
      { name: 'Tailwind CSS', icon: '/icons-tech/tailwind.svg' },
    ],
  },
  {
    role: 'Freelance Frontend Developer',
    company: 'CricketWinner LLC',
    companyImg: '/company-images/cricketwinner.webp',
    intro: "Modernized CricketWinner's public-facing website by migrating it from a WordPress theme to a React front end.",
    period: 'June, 2021 — Nov, 2022',
    details: [
      "Migrated the site's WordPress theme to React and CSS, rebuilding the layout to modern standards and integrating WCAG accessibility guidelines.",
      'Converted all images to WebP and removed render-blocking resources, reducing load time by 46%.',
      'Redesigned all public-facing pages with responsive layouts and current design standards, and optimized article pages for SEO with meta tags, structured data, semantic headings, and improved page speed.',
      'Integrated dynamic Google Ads and custom ad spaces into the page layouts.',
      'Implemented React Query caching and query management to cut redundant API requests.',
      "Collaborated with the client's back-end developers to design and integrate APIs.",
    ],
    techstack: [
      { name: 'React.js', icon: '/icons-tech/react.svg' },
      { name: 'React Query', icon: '/icons-tech/reactquery.svg' },
      { name: 'HTML', icon: '/icons-tech/html.svg' },
      { name: 'JavaScript', icon: '/icons-tech/javascript.svg' },
      { name: 'CSS', icon: '/icons-tech/css.svg' },
      { name: 'Google Ads', icon: '/icons-tech/googleads.svg' },
      { name: 'WCAG', icon: '/icons-tech/wcag.svg' },
      { name: 'Figma', icon: '/icons-tech/figma.svg' },
    ],
  },
];

export const educationItems = [
  {
    title: 'Master In Computer Application',
    institution: 'Sister Nivedita University, Kolkata',
    period: '2024 — 2026',
  },
  {
    title: 'Bachelor Of Computer Application',
    institution: 'University of Engineering & Management, Kolkata',
    period: '2021 — 2024',
  },
  {
    title: 'Indian School Certificate (ISC)',
    institution: 'Julien Day School, Kolkata',
    period: '2019 — 2020',
  },
  {
    title: 'Council for the Indian School Certificate Examinations (CISCE)',
    institution: 'Julien Day School, Kolkata',
    period: '2017 — 2018',
  },
];
