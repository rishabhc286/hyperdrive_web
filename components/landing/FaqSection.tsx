"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Section } from "@/components/landing/Section";
import { renderInlineCode } from "@/components/landing/renderInlineCode";

interface Faq {
  question: string;
  /** Paragraphs; `backticks` render as inline code (and are stripped for JSON-LD). */
  answer: string[];
}

const FAQS: Faq[] = [
  {
    question: "Does HyperDrive store my cloud files on its own servers?",
    answer: [
      "No. There is no HyperDrive server for your files. They go straight from Google Drive or Dropbox to your PC over an encrypted connection.",
      "Your sign-ins are encrypted on your PC with Windows DPAPI, and the file cache stays on your PC too. This website stores only what you enter in the waitlist form: your email address and the clouds you picked.",
    ],
  },
  {
    question: "How does it handle huge files on a laptop with low disk space?",
    answer: [
      "HyperDrive downloads a file in pieces of at most 4 MB as an app reads it. Jump to the end of a long video, and it fetches that part instead of everything before it.",
      "The pieces are kept in an encrypted cache with a limit you choose (5 GB by default). When it's full, the pieces you used least recently are removed. If your disk is almost full, the cache pauses.",
      "Copying a file off `H:\\` or reading it to the end still downloads all of it.",
    ],
  },
  {
    question: "Can I edit and save files directly inside H:\\?",
    answer: [
      "Not yet. The drive is read-only: you can open files and copy them to your PC, but HyperDrive never uploads, changes, or deletes anything in your clouds.",
      "Files need an internet connection when you open them. The cache isn't an offline copy.",
    ],
  },
  {
    question: "What works in the beta?",
    answer: [
      "Windows 10 and Windows 11 (64-bit), with Google Drive (My Drive) and Dropbox. OneDrive, macOS, Linux, Google Docs/Sheets/Slides, and files shared with you on Google Drive aren't supported yet.",
      "Until Google approves HyperDrive, only invited testers can connect Google Drive, and Google asks them to reconnect about once a week. Dropbox doesn't need an invite from us to connect.",
      "The installer isn't signed yet, so Windows shows a warning before it runs.",
    ],
  },
  {
    question: "How is this different from the Google Drive or Dropbox desktop apps?",
    answer: [
      "Those apps each show their own cloud, and they can also save and sync your changes. HyperDrive puts both clouds, and several accounts of each, on one drive letter for reading.",
      "It also keeps one size limit for the whole cache, and its code is open source under GPL-3.0.",
    ],
  },
];

const toPlainText = (paragraphs: string[]) => paragraphs.join(" ").replaceAll("`", "");

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: toPlainText(f.answer) },
  })),
};

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <Section
      id="faq"
      label="FAQ"
      title="Questions people ask first."
      description="Privacy, disk usage, editing, and platform support."
    >
      <script
        type="application/ld+json"
        // Static, author-controlled content; `<` escaped so it can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\u003c") }}
      />

      <div className="border-t border-line md:ml-[13rem]">
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          const buttonId = `${baseId}-q${i}`;
          const panelId = `${baseId}-a${i}`;
          return (
            <div key={faq.question} className="border-b border-line">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-6 py-5 text-left text-[15px] text-ink"
                >
                  <span className="flex-1">{faq.question}</span>
                  <Plus
                    className={`size-4 shrink-0 text-ink-subtle transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden
                  />
                </button>
              </h3>
              {/* grid-rows 0fr → 1fr animates height without measuring */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="flex max-w-2xl flex-col gap-3 pb-6 text-sm leading-relaxed text-ink-muted">
                    {faq.answer.map((paragraph) => (
                      <p key={paragraph}>{renderInlineCode(paragraph)}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
