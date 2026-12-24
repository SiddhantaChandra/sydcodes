"use client";

import {
  ArrowUpRight,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import ContactForm from "../components/Contact/ContactForm";
import ScrollScene, { ScrollSceneItem } from "../components/ScrollScene";

const contactLinks = [
  {
    label: "Email",
    value: "iamsiddhanta.10@gmail.com",
    href: "mailto:iamsiddhanta.10@gmail.com",
    description: "Best for project discussions and direct outreach.",
    icon: EnvelopeSimple,
  },
  {
    label: "LinkedIn",
    value: "siddhantachandra",
    href: "https://www.linkedin.com/in/siddhantachandra/",
    description: "Professional profile, experience, and current work.",
    icon: LinkedinLogo,
  },
  {
    label: "GitHub",
    value: "SiddhantaChandra",
    href: "https://github.com/SiddhantaChandra",
    description: "Code, experiments, and shipped projects.",
    icon: GithubLogo,
  },
  {
    label: "Download Resume",
    value: "SiddhantaChandra_CV.pdf",
    href: "/SiddhantaChandra_CV.pdf",
    description: "Full CV with experience, projects, and education.",
    icon: DownloadSimple,
  },
];

function ContactLink({ item }) {
  const isExternal = item.href.startsWith("http");
  const isDownload = item.href.endsWith(".pdf");
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      download={isDownload ? true : undefined}
      className="group flex h-full items-center gap-4 border-t border-primary/15 py-4 transition-colors duration-300 hover:border-primary/50"
    >
      <Icon
        aria-hidden="true"
        className="shrink-0 text-primary/75 transition-colors duration-300 group-hover:text-primary"
        size={24}
      />
      <span className="min-w-0 flex-1">
        <span className="block font-oswald text-xl font-medium leading-tight text-primary">
          {item.label}
        </span>
        <span className="mt-1 block break-words text-sm text-primary/90">
          {item.value}
        </span>
        <span className="mt-0.5 block text-sm text-primary/70">
          {item.description}
        </span>
      </span>
      {isDownload ? null : (
        <ArrowUpRight
          aria-hidden="true"
          className="shrink-0 text-primary/75 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          size={18}
          weight="bold"
        />
      )}
    </a>
  );
}

export default function ContactMe() {
  return (
    <ScrollScene id="contact" enableExit={false}>
      {({ progress, animated, enableExit }) => (
        <>
          <ScrollSceneItem
            compactPreset="heading"
            progress={progress}
            animated={animated}
            enableExit={enableExit}
            enterY={48}
            className="mb-8 lg:mb-10"
          >
            <h2 className="section-title">Let&apos;s build something together.</h2>
          </ScrollSceneItem>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-stretch lg:gap-14">
            <ScrollSceneItem
              compactPreset="form"
              progress={progress}
              animated={animated}
              enableExit={enableExit}
              index={1}
              enterX={-64}
              enterY={64}
              enterScale={0.98}
              className="min-w-0"
            >
              <ContactForm animateEntrance={false} />
            </ScrollSceneItem>

            <div className="grid">
              {contactLinks.map((item, index) => (
                <ScrollSceneItem
                  key={item.label}
                  progress={progress}
                  animated={animated}
                  enableExit={enableExit}
                  index={index + 2}
                  enterX={64}
                  enterY={80 + index * 8}
                  className="min-w-0"
                >
                  <ContactLink item={item} />
                </ScrollSceneItem>
              ))}
            </div>
          </div>
        </>
      )}
    </ScrollScene>
  );
}
