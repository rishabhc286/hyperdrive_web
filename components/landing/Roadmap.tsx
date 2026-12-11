import { Section } from "@/components/landing/Section";

type PhaseStatus = "Done" | "In progress" | "Up next" | "Planned";

interface Phase {
  title: string;
  status: PhaseStatus;
  deliverables: string[];
}

const PHASES: Phase[] = [
  {
    title: "Virtual drive",
    status: "Done",
    deliverables: [
      "Read-only H:\\ drive in Windows File Explorer",
      "Google Drive and Dropbox connections",
      "Several accounts side by side",
      "Sign-in without a HyperDrive server",
    ],
  },
  {
    title: "Streaming and cache",
    status: "Done",
    deliverables: [
      "On-demand downloads in 4 MB pieces",
      "Read-ahead and faster video start",
      "Encrypted local cache with a size limit",
    ],
  },
  {
    title: "Hardening and installer",
    status: "Done",
    deliverables: [
      "Security review and automated checks",
      "Plain-language app with light and dark themes",
      "Windows installer",
    ],
  },
  {
    title: "Closed beta",
    status: "In progress",
    deliverables: ["Testing on more PCs", "Update notifications", "Fixes from beta feedback"],
  },
  {
    title: "Public launch",
    status: "Planned",
    deliverables: ["Google verification, so anyone can connect Google Drive", "Dropbox production approval", "Public release"],
  },
];

const STATUS_STYLE: Record<PhaseStatus, { text: string; dot: string }> = {
  Done: { text: "text-ink-muted", dot: "bg-ink-muted" },
  "In progress": { text: "text-accent", dot: "bg-accent" },
  "Up next": { text: "text-ink-muted", dot: "bg-ink-muted" },
  Planned: { text: "text-ink-subtle", dot: "border border-ink-subtle" },
};

/** Five-phase build roadmap as a plain, fully visible list. */
export function Roadmap() {
  return (
    <Section
      id="roadmap"
      label="Roadmap"
      title="Where HyperDrive is today, and what comes next."
      description="The app works and is in beta. The public launch comes after more testing and the cloud providers' approval."
    >
      <ol className="border-t border-line">
        {PHASES.map((phase, i) => {
          const status = STATUS_STYLE[phase.status];
          return (
            <li
              key={phase.title}
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-8"
            >
              <p className="text-sm text-ink-subtle">Phase {i + 1}</p>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{phase.title}</h3>
                <p className={`mt-2 inline-flex items-center gap-2 text-sm ${status.text}`}>
                  <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden />
                  {phase.status}
                </p>
              </div>
              <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-ink-muted">
                {phase.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
