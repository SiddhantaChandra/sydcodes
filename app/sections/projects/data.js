import slaysuki1 from "@/public/project-image/slaysuki/1-opt.webp";
import slaysuki2 from "@/public/project-image/slaysuki/2-opt.webp";
import slaysuki3 from "@/public/project-image/slaysuki/3-opt.webp";
import slaysuki4 from "@/public/project-image/slaysuki/4-opt.webp";
import slaysuki5 from "@/public/project-image/slaysuki/5-opt.webp";
import slaysuki6 from "@/public/project-image/slaysuki/6-opt.webp";
import urmi1 from "@/public/project-image/urmi-portfolio/1-opt.webp";
import urmi2 from "@/public/project-image/urmi-portfolio/2-opt.webp";
import urmi3 from "@/public/project-image/urmi-portfolio/3-opt.webp";
import urmi4 from "@/public/project-image/urmi-portfolio/4-opt.webp";
import zestquiz1 from "@/public/project-image/zestquiz/1-opt.webp";
import zestquiz2 from "@/public/project-image/zestquiz/2-opt.webp";
import zestquiz3 from "@/public/project-image/zestquiz/3-opt.webp";
import zestquiz4 from "@/public/project-image/zestquiz/4-opt.webp";

export const projects = [
  {
    title: "Slaysuki TCG",
    tint: "#15100a",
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
    images: [slaysuki1, slaysuki2, slaysuki3, slaysuki4, slaysuki5, slaysuki6],
  },
  {
    title: "Journalist Portfolio & CMS",
    tint: "#0a1216",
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
    tint: "#110c1b",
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

export const techIcons = {
  "Next.js": "nextjs.svg",
  React: "react.svg",
  NestJS: "nestjs.svg",
  TypeScript: "typescript.svg",
  JavaScript: "javascript.svg",
  PostgreSQL: "postgresql.svg",
  Supabase: "supabase.svg",
  "Prisma ORM": "prisma.svg",
  Prisma: "prisma.svg",
  Redis: "redis.svg",
  "TanStack Query": "reactquery.svg",
  "Tailwind CSS": "tailwind.svg",
  Tailwind: "tailwind.svg",
  BullMQ: "bullmq.png",
  "Cloudflare R2": "cloudflare-r2.svg",
  Razorpay: "razorpay.svg",
  Shiprocket: "shiprocket.png",
  BlockNote: "blocknote.svg",
  "JWT Authentication": "jsonwebtokens.svg",
  "DeepSeek API": "deepseek.svg",
  Docker: "docker.svg",
};
