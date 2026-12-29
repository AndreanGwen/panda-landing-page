"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { GitHubButton } from "@/components/GitHubButton";
import { Threads } from "@/components/reactbits/Threads";
import { REPO_CLONE_URL } from "@/lib/content";

const TAGS = [
  "Xcode 16+",
  "iOS 17+",
  "SwiftUI · SwiftData · Swift Charts",
  "Tanpa dependensi pihak ketiga",
];

export function GithubCta() {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(REPO_CLONE_URL);
      } else {
        throw new Error("clipboard unavailable");
      }
    } catch {
      const area = document.createElement("textarea");
      area.value = REPO_CLONE_URL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* noop */
      }
      document.body.removeChild(area);
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="github" className="section cta">
      <div className="cta-bg" aria-hidden="true">
        <div className="cta-glow" />
        <div className="cta-dots" />
        <div className="cta-threads">
          <Threads opacity={0.45} lines={54} speed={0.8} spread={0.7} />
        </div>
        <div className="cta-fade" />
      </div>

      <div className="container-x cta-inner">
        <span className="label-mono cta-label" data-reveal="down">
          07 — Sumber terbuka
        </span>
        <h2 className="h-section cta-title" data-reveal="up">
          Lihat cara Panda
          <br />
          <em className="serif-it tone-blue">dibangun.</em>
        </h2>
        <p
          className="lead cta-lead"
          data-reveal="up"
          style={{ "--rd": "90ms" } as React.CSSProperties}
        >
          Model data SwiftData, perhitungan saldo, pembaca bukti pembayaran,
          sampai arsip backup terenkripsi—semuanya terbuka untuk dibaca,
          dipelajari, dan dikembangkan.
        </p>

        <div
          className="cta-actions"
          data-reveal="up"
          style={{ "--rd": "160ms" } as React.CSSProperties}
        >
          <GitHubButton
            variant="ivory"
            label="View on GitHub"
            className="cta-primary"
          />
          <a href="#panda-tap" className="cta-second">
            Coba demo Panda Tap <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div
          className="cta-term"
          data-reveal="up"
          style={{ "--rd": "220ms" } as React.CSSProperties}
        >
          <div className="cta-term-bar">
            <span className="cta-term-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="cta-term-title">terminal — panda</span>
            <button
              type="button"
              className="cta-copy"
              onClick={copy}
              aria-label="Salin perintah git clone repositori Panda"
            >
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
              <span aria-live="polite">{copied ? "Tersalin" : "Salin"}</span>
            </button>
          </div>
          <pre className="cta-term-body">
            <code>
              <span className="cta-line">
                <span className="cta-prompt">$</span>{" "}
                <span className="cta-cmd">git clone</span>{" "}
                <span className="cta-str">{REPO_CLONE_URL}</span>
              </span>
              <span className="cta-line">
                <span className="cta-prompt">$</span>{" "}
                <span className="cta-cmd">cd</span> panda-ios-finance-app
              </span>
              <span className="cta-line">
                <span className="cta-prompt">$</span>{" "}
                <span className="cta-cmd">open</span> Panda.xcodeproj{" "}
                <span className="cta-comment"># Xcode 16+ · iOS 17+</span>
              </span>
            </code>
          </pre>
        </div>

        <ul className="cta-tags" data-reveal="up">
          {TAGS.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      <img
        className="cta-mascot"
        src="/brand/mascot-success.webp"
        alt="Maskot Panda merayakan sambil memegang piala"
        width={640}
        height={640}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
