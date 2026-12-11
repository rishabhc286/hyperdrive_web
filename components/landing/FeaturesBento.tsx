import type { ReactNode } from "react";
import { Section } from "@/components/landing/Section";

interface Feature {
  title: string;
  body: ReactNode;
}

const Code = ({ children }: { children: ReactNode }) => <code className="font-mono text-[0.92em] text-ink">{children}</code>;

const FEATURES: Feature[] = [
  {
    title: "One drive for both clouds",
    body: (
      <>
        Google Drive and Dropbox under a single <Code>H:\</Code>, with several accounts of each side by side. Pick another
        letter if you like.
      </>
    ),
  },
  {
    title: "Range streaming",
    body: "Files are fetched in pieces of at most 4 MB, with read-ahead for videos, so VLC can start before the file “downloads”.",
  },
  {
    title: "Encrypted, capped cache",
    body: "Pieces you open are kept in an AES-256 encrypted cache, 5 GB by default. Change the size or folder, or turn it off. It pauses when your disk runs low.",
  },
  {
    title: "Read-only by design",
    body: "HyperDrive never uploads, changes, or deletes anything in your clouds. It asks Google and Dropbox for read-only file access.",
  },
  {
    title: "Credentials stay local",
    body: "Your sign-ins are encrypted by Windows on your PC and go only to Google and Dropbox. There is no HyperDrive account.",
  },
  {
    title: "Free and open source",
    body: "HyperDrive is licensed under GPL-3.0, so anyone can read the code, check what it does, or build it themselves.",
  },
];

/** Core capabilities — plain text in a hairline grid. */
export function FeaturesBento() {
  return (
    <Section
      id="features"
      label="Features"
      title="A drive, not another sync client."
      description="HyperDrive adds a drive letter to Windows, so your apps open cloud files through ordinary file calls."
    >
      <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="bg-obsidian p-6 sm:p-7">
            <h3 className="text-[15px] font-medium text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{feature.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
