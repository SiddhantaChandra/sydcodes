import urmi1 from "@/public/project-image/urmi-portfolio/1-opt.webp";
import urmi2 from "@/public/project-image/urmi-portfolio/2-opt.webp";
import urmi3 from "@/public/project-image/urmi-portfolio/3-opt.webp";
import urmi4 from "@/public/project-image/urmi-portfolio/4-opt.webp";
import zestquiz1 from "@/public/project-image/zestquiz/1-opt.webp";
import zestquiz2 from "@/public/project-image/zestquiz/2-opt.webp";
import zestquiz3 from "@/public/project-image/zestquiz/3-opt.webp";
import zestquiz4 from "@/public/project-image/zestquiz/4-opt.webp";

const storefront = [
  ["home", "Storefront and latest singles"],
  ["singles", "Trading card catalog and filters"],
  ["product", "Kyogre ex condition and price"],
  ["accessories", "Accessories catalog"],
  ["variant", "Horizon slab guard details"],
  ["guide", "Card condition guide"],
].map(([name, alt]) => ({
  src: `/project-image/slaysuki/${name}-1440.webp`,
  mobile: `/project-image/slaysuki/${name}-390.webp`,
  width: 2880,
  height: 1800,
  alt,
}));

export const projects = [
  {
    title: "Slaysuki TCG",
    tab: "Slaysuki TCG",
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
    title: "Journalist Portfolio & CMS",
    tab: "Journalist Portfolio",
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
    images: [urmi1, urmi2, urmi3, urmi4],
  },
  {
    title: "ZestQuiz",
    tab: "ZestQuiz",
    type: "AI Platform",
    description: "A quiz platform with AI-powered generation and performance tracking.",
    highlights: [
      "Quiz creation and management with an admin dashboard and JWT-based role authentication",
      "Results and analytics for quiz attempts",
      "Automated quiz generation using the DeepSeek API",
      "Separate AI chat support feature with REST APIs and persistent conversation history",
    ],
    tech: ["TypeScript", "Next.js", "React", "NestJS", "PostgreSQL", "Prisma ORM", "JWT Authentication", "DeepSeek API", "Tailwind CSS", "Docker"],
    github: "https://github.com/SiddhantaChandra/ZestQuiz",
    live: "https://zest-quiz.vercel.app/",
    images: [zestquiz1, zestquiz2, zestquiz3, zestquiz4],
  }
];
