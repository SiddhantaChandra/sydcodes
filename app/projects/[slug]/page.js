import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, GithubLogo } from "@phosphor-icons/react/ssr";
import { projects } from "@/app/sections/projects/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = `${project.title} case study - Siddhanta Chandra`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title, description: project.description, url: `/projects/${slug}` },
  };
}

const linkClass = "inline-flex min-h-11 items-center gap-2 font-semibold text-primary transition-colors hover:text-[#ffb068]";

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const [cover, ...rest] = project.images;

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 text-primary md:py-14">
      <Link href="/#projects" className={linkClass}>
        <ArrowLeft aria-hidden /> All projects
      </Link>

      <header className="mt-8">
        <p className="text-sm uppercase tracking-widest text-primary/70">{project.type}</p>
        <h1 className="section-title mt-2">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-primary/90">{project.description}</p>
        <nav aria-label="Project links" className="mt-4 flex gap-6">
          <a href={project.live} target="_blank" rel="noreferrer" className={linkClass}>
            Live site <ArrowRight aria-hidden />
          </a>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className={linkClass}>
              <GithubLogo aria-hidden /> GitHub
            </a>
          )}
        </nav>
      </header>

      <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} unoptimized priority
        className="mt-8 h-auto w-full rounded-xl" />

      <section className="mt-12">
        <h2 className="font-oswald text-2xl font-semibold uppercase">What I built</h2>
        <ul className="mt-4 max-w-2xl list-disc space-y-3 pl-5 text-primary/90">
          {project.highlights.map((text) => <li key={text}>{text}</li>)}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-oswald text-2xl font-semibold uppercase">Built with</h2>
        <p className="mt-3 max-w-2xl text-primary/90">{project.tech.join(", ")}.</p>
      </section>

      <section className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3" aria-label="Screens">
        {rest.map(({ mobile, alt }) => (
          <Image key={mobile.src} src={mobile.src} width={mobile.width} height={mobile.height} alt={alt} unoptimized
            className="h-auto w-full rounded-lg" />
        ))}
      </section>
    </main>
  );
}
