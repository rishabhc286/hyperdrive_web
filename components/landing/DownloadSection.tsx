import { Section } from "@/components/landing/Section";
import { RELEASES_URL } from "@/lib/site";

const STEPS = [
  {
    title: "Run the installer",
    body: "It isn't signed yet, so Windows may warn you. Choose More info, then Run anyway.",
  },
  {
    title: "Allow the drive software",
    body: "Windows asks for permission once, to install WinFsp, the free driver that adds the drive letter.",
  },
  {
    title: "Connect and turn on H:\\",
    body: "Add your account, turn on the drive, and open your files in File Explorer.",
  },
] as const;

/** Installer download. `/download` redirects to the newest published installer. */
export function DownloadSection() {
  return (
    <Section
      id="download"
      label="Download"
      title="Get HyperDrive for Windows."
      description="Free for Windows 10 and 11, 64-bit. Dropbox works right away. Google Drive is invite-only for now, so join the waitlist first."
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        {/* Plain links: these leave the site, so Next.js must not prefetch them. */}
        <a
          href="/download"
          rel="nofollow"
          className="inline-flex h-10 items-center rounded-md bg-ink px-4 text-sm font-medium text-obsidian transition-colors hover:bg-white"
        >
          Download for Windows
        </a>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          All versions and checksums ↗
        </a>
      </div>
      <p className="mt-4 text-sm text-ink-subtle">Beta · about 150 MB</p>

      <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <p className="text-sm text-ink-subtle tabular-nums">0{i + 1}</p>
            <h3 className="mt-2 text-[15px] font-medium text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
