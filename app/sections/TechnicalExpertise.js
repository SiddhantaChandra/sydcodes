"use client";

import ScrollScene, { ScrollSceneItem } from "../components/ScrollScene";

const expertiseGroups = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Tailwind", "TanStack Query"],
  },
  {
    title: "Backend",
    items: ["NestJS", "Express", "PostgreSQL", "Prisma"],
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "Postman", "Figma"],
  },
  {
    title: "Working with AI",
    items: ["Codex", "Open Code", "Multi-agent coding & Workflow"],
    note: {
      title: "Agentic development",
      description:
        "Building with autonomous coding agents to streamline development and boost productivity.",
    },
  },
];

function ExpertiseRow({ group }) {
  return (
    <div className="expertise-row grid gap-x-10 gap-y-3 border-t border-primary/15 lg:grid-cols-[11rem_minmax(0,1fr)] lg:items-baseline">
      <h3 className="text-base font-medium text-primary/75">{group.title}</h3>
      <div>
        <ul className="expertise-skills flex flex-wrap font-oswald font-medium text-primary">
          {group.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {group.note ? (
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-primary/75 lg:text-base">
            <span className="font-semibold text-primary">{group.note.title}.</span>{" "}
            {group.note.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function TechnicalExpertise() {
  return (
    <ScrollScene id="expertise">
      {({ progress, animated }) => (
        <>
          <ScrollSceneItem
            compactPreset="heading"
            progress={progress}
            animated={animated}
            enterY={48}
            className="mb-8 lg:mb-10"
          >
            <h2 className="section-title">What I&apos;m good at</h2>
          </ScrollSceneItem>

          {expertiseGroups.map((group, index) => (
            <ScrollSceneItem
              key={group.title}
              progress={progress}
              animated={animated}
              index={index + 1}
              enterX={64}
              enterY={80 + index * 12}
              exitX={-64 - index * 12}
              exitY={-80}
            >
              <ExpertiseRow group={group} />
            </ScrollSceneItem>
          ))}
        </>
      )}
    </ScrollScene>
  );
}
