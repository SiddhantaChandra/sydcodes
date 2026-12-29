// Filenames use viewport widths. All captures are rendered at 2x.
function gallery(folder, shots) {
  return shots.map(([name, alt, width = 390, height = 844]) => ({
    src: `/project-image/${folder}/${name}-1440.webp`,
    width: 2880,
    height: 1800,
    mobile: {
      src: `/project-image/${folder}/${name}-${width}.webp`,
      width: width * 2,
      height: height * 2,
    },
    alt,
  }));
}

const storefront = gallery("slaysuki", [
  ["home", "Storefront and latest singles"],
  ["singles", "Trading card catalog and filters"],
  ["product", "Kyogre ex condition and price"],
  ["variant", "Horizon slab guard details"],
  ["guide", "Card condition guide"],
  ["accessories", "Accessories catalog"],
]);

const portfolio = gallery("urmi-portfolio", [
  ["main", "Urmi Chakraborty’s creator portfolio and introduction"],
  ["stories", "Illustrated storytelling and collaboration cards"],
  ["insights", "Charts showing the audience breakdown"],
  ["byline", "Featured brand collaborations"],
  ["contact", "Collaboration inquiry form"],
  ["articles", "Carousel of published entertainment articles"],
]);

// ZestQuiz is hidden for now: uncomment this and its entry in `projects` to bring it back.
// // The admin tables overflow at the narrower catalog viewport.
// const quizzes = gallery("zestquiz", [
//   ["dark", "ZestQuiz catalog with topic filters", 640, 1100],
//   ["science", "Science quizzes filtered by category", 640, 1100],
//   ["form", "AI quiz generator with topic and question count fields", 1100, 1200],
//   ["manual", "Manual quiz and question editor", 1100, 1200],
//   ["preview", "Preview of a Kolkata quiz with the correct answer highlighted", 1100, 1200],
//   ["dashboard", "Admin dashboard with quiz totals and recent quizzes", 1100, 1200],
// ]);

export const projects = [
  {
    slug: "slaysuki",
    title: "Slaysuki TCG",
    tab: "Slaysuki TCG",
    // Tab fill and its text, sampled from the project's own screenshots.
    color: "#d0fb00",
    onColor: "#161616",
    type: "E-commerce",
    description: "Full-stack trading card marketplace, built end to end and still in progress.",
    highlights: [
      "Customer storefront and custom CMS for inventory and order management",
      "Inventory reservation and order locking to prevent overselling limited stock under concurrent demand",
      "Razorpay payments and Shiprocket shipping automation",
      "Jest and Playwright tests for checkout and order-locking flows, self-hosted on a Linux VPS",
    ],
    tech: ["TypeScript", "Next.js", "React", "NestJS", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "TanStack Query", "Redis", "BullMQ", "Cloudflare R2", "Razorpay", "Shiprocket"],
    live: "https://www.slaysuki.com/",
    images: storefront,
  },
  {
    slug: "mediakit",
    title: "Mediakit",
    tab: "Mediakit",
    color: "#ac2b40",
    onColor: "#e3e3e1",
    type: "Client Work",
    description: "A full-stack portfolio and blogging platform for a journalist.",
    highlights: [
      "Public portfolio and blog for showcasing articles and published work",
      "Custom CMS with a rich-text editor for article management",
      "Media management and cloud-based file storage",
      "Secure authentication for managing and publishing content",
    ],
    tech: ["TypeScript", "JavaScript", "Next.js", "React", "NestJS", "Supabase", "Prisma ORM", "Tailwind CSS", "TanStack Query", "Cloudflare R2", "BlockNote"],
    github: "https://github.com/SiddhantaChandra/urmi-portfolio-website",
    live: "https://www.urmichakraborty.com/",
    images: portfolio,
  },
//   {
//     slug: "zestquiz",
//     title: "ZestQuiz",
//     tab: "ZestQuiz",
//     color: "#7b2bce",
//     onColor: "#e3e3e1",
//     type: "AI Platform",
//     description: "A quiz platform with AI-powered generation and performance tracking.",
//     highlights: [
//       "Quiz creation and management with an admin dashboard and JWT-based role authentication",
//       "Results and analytics for quiz attempts",
//       "Automated quiz generation using the DeepSeek API",
//       "Separate AI chat support feature with REST APIs and persistent conversation history",
//     ],
//     tech: ["TypeScript", "Next.js", "React", "NestJS", "PostgreSQL", "Prisma ORM", "JWT Authentication", "DeepSeek API", "Tailwind CSS", "Docker"],
//     github: "https://github.com/SiddhantaChandra/ZestQuiz",
//     live: "https://zest-quiz.vercel.app/",
//     images: quizzes,
//   }
];
