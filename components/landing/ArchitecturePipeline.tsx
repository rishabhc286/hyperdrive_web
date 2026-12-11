"use client";

import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Section } from "@/components/landing/Section";

interface ArchitectureLayer {
  id: string;
  name: string;
  tech: string;
  mode: string;
  role: string;
  protocols: string[];
  latency: { value: string; note: string };
  bottleneck: string;
  /** What a single read looks like at this layer. */
  trace: string;
}

const LAYERS: ArchitectureLayer[] = [
  {
    id: "apps",
    name: "Windows File Explorer / Apps",
    tech: "Win32 File I/O",
    mode: "User mode",
    role: "Explorer, VLC, Edge, or another Windows program opens files on H:\\ with ordinary CreateFile / ReadFile calls. No plugins or app changes.",
    protocols: ["CreateFileW", "ReadFile", "Directory listing"],
    latency: { value: "Read-only", note: "apps can open and copy files, but not save to H:\\" },
    bottleneck:
      "Apps expect a local disk: they seek around and make small reads. HyperDrive answers those calls, so you don't have to download a file before opening it.",
    trace: "ReadFile(hFile, buf, 1048576, &read, NULL)",
  },
  {
    id: "vfs",
    name: "HyperDrive Virtual Drive",
    tech: "WinFsp · C++20",
    mode: "Kernel → user mode",
    role: "The WinFsp driver receives Windows' file requests and passes them to HyperDrive's drive program, which runs as a normal user process.",
    protocols: ["IRP_MJ_READ", "IRP_MJ_DIRECTORY_CONTROL", "WinFsp user-mode API"],
    latency: { value: "30 seconds", note: "how long a folder listing is remembered" },
    bottleneck:
      "Explorer asks for the same folder details again and again. Remembering a listing briefly means browsing H:\\ doesn't turn into a storm of cloud API calls.",
    trace: "IRP_MJ_READ → Read(off=0x023800000, len=1 MiB)",
  },
  {
    id: "core",
    name: "Local Agent",
    tech: "Java 21 · loopback HTTP",
    mode: "User mode process",
    role: "Runs on your PC and serves the drive: it checks every request, limits how many downloads run at once, and lets readers of the same cached chunk share one download.",
    protocols: ["HTTP on 127.0.0.1", "Per-mount access key", "Shared downloads", "Read cancellation"],
    latency: { value: "127.0.0.1", note: "the agent can't be reached from other computers" },
    bottleneck:
      "Without one place in charge, several programs reading the same part of a file could each download it. The agent shares that work and stops it when you turn the drive off.",
    trace: "POST http://127.0.0.1/local/v1/vfs/read  (offset=595591168, length=1048576)",
  },
  {
    id: "streaming",
    name: "Streaming Engine",
    tech: "HTTP Range Requests · 4 MB chunks",
    mode: "User mode, network I/O",
    role: "Turns file reads into ranged downloads of at most 4 MB, and reads ahead when a file is read from start to end, as in video playback.",
    protocols: ["Range: bytes=a-b", "206 Partial Content", "Growing read-ahead"],
    latency: { value: "Up to 48 MB", note: "default read-ahead; you can lower it or turn it off" },
    bottleneck:
      "Each request to a cloud has a wait before the first byte. Fewer, larger requests and read-ahead hide most of that wait during playback.",
    trace: "chunk #0142 → Range: bytes=595591168-599785471",
  },
  {
    id: "cache",
    name: "Encrypted Local Cache",
    tech: "AES-256-GCM · key protected by Windows",
    mode: "Local disk",
    role: "Chunks you've read are encrypted and kept on your disk. They are used again only for the same version of the file, and the least recently used ones are removed first.",
    protocols: ["AES-256-GCM", "Windows DPAPI", "LRU eviction", "Low-disk pause"],
    latency: { value: "5 GB", note: "default limit; change it, move it, or turn it off in Settings" },
    bottleneck:
      "A big cloud account doesn't fit on a small laptop disk. A capped cache keeps what you use close and leaves the rest in the cloud.",
    trace: "cache lookup: file revision + chunk 142  -- miss",
  },
  {
    id: "cloud",
    name: "Cloud Connections",
    tech: "Google Drive API · Dropbox API",
    mode: "Network",
    role: "Lists folders and downloads file ranges straight from Google and Dropbox over HTTPS, and renews your sign-in when needed.",
    protocols: ["files.get?alt=media", "/2/files/download", "OAuth 2.0 with PKCE"],
    latency: { value: "About 1 second", note: "typical wait for the first byte on our test connection" },
    bottleneck:
      "Google and Dropbox have different APIs and limits. This layer handles the differences, so the rest of HyperDrive only asks for “these bytes of this file”.",
    trace: "GET /drive/v3/files/1aF9xQm7Lr2?alt=media  →  206 Partial Content",
  },
];

export function ArchitecturePipeline() {
  const [active, setActive] = useState(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onListKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const delta = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = Math.min(LAYERS.length - 1, Math.max(0, active + delta));
    setActive(next);
    buttonRefs.current[next]?.focus();
  };

  return (
    <Section
      id="architecture"
      label="Architecture"
      title={
        <>
          Under the hood: from <code className="font-mono text-[0.85em]">IRP_MJ_READ</code> to cloud API.
        </>
      }
      description="Six layers turn a plain Win32 read into a ranged cloud fetch. Select a layer to see what it does."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        {/* Layer list */}
        <ol aria-label="Architecture layers" onKeyDown={onListKeyDown} className="border-t border-line">
          {LAYERS.map((layer, i) => {
            const isActive = i === active;
            return (
              <Fragment key={layer.id}>
                <li className="border-b border-line">
                  <button
                    ref={(el) => {
                      buttonRefs.current[i] = el;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="architecture-inspector"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className={`w-6 shrink-0 text-sm tabular-nums ${isActive ? "text-accent" : "text-ink-subtle"}`}>
                      0{i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-[15px] transition-colors ${isActive ? "text-ink" : "text-ink-muted group-hover:text-ink"}`}>
                        {layer.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-subtle">{layer.tech}</span>
                    </span>
                  </button>
                </li>
                {i === 0 && (
                  <li aria-hidden="true" className="flex items-center gap-3 border-b border-dashed border-line py-2 pl-10 text-xs text-ink-subtle">
                    Kernel boundary — I/O Manager → WinFsp
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>

        {/* Inspector — all panels share one grid cell, so the column never changes height. */}
        <div id="architecture-inspector" aria-live="polite" className="grid lg:border-l lg:border-line lg:pl-12">
          {LAYERS.map((layer, i) => (
            <article
              key={layer.id}
              aria-hidden={i !== active}
              inert={i !== active}
              className={`[grid-area:1/1] ${i === active ? "" : "invisible"}`}
            >
              <p className="text-sm text-ink-subtle">
                Layer {i + 1} · {layer.mode}
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-ink">{layer.name}</h3>

              <dl className="mt-8 flex flex-col gap-6 text-sm">
                <Row label="Role">{layer.role}</Row>
                <Row label="Key protocols">
                  <span className="font-mono text-[13px] text-ink">{layer.protocols.join(" · ")}</span>
                </Row>
                <Row label="Key detail">
                  <span className="text-ink">{layer.latency.value}</span>{" "}
                  <span className="text-ink-subtle">— {layer.latency.note}</span>
                </Row>
                <Row label="Why it matters">{layer.bottleneck}</Row>
              </dl>

              <p className="mt-8 border-t border-line pt-4 font-mono text-xs break-words text-ink-subtle">{layer.trace}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-ink-subtle">{label}</dt>
      <dd className="mt-1 leading-relaxed text-ink-muted">{children}</dd>
    </div>
  );
}
