"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ShieldCheck,
} from "lucide-react";
import { GitHubButton } from "@/components/GitHubButton";
import { AppleIcon, AndroidIcon } from "@/components/icons/PlatformIcons";
import { Threads } from "@/components/reactbits/Threads";
import { APK_SHA256, APK_URL, APK_VERSION } from "@/lib/content";

const THREAD_COLORS = ["#2b4fb5", "#4a6ee0", "#7042b7", "#c5543f", "#087661"];

const TAGS = [
  "Android 10+ · minSdk 29",
  "Kotlin · Jetpack Compose · Room",
  "Tanpa izin internet",
  "APK universal ±44,3 MB",
];

export function AndroidCta() {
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
        await navigator.clipboard.writeText(APK_SHA256);
      } else {
        throw new Error("clipboard unavailable");
      }
    } catch {
      const area = document.createElement("textarea");
      area.value = APK_SHA256;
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
    <section id="unduh" className="section acta">
      <div className="acta-bg" aria-hidden="true">
        <div className="acta-glow" />
        <div className="acta-dots" />
        <div className="acta-threads">
          <Threads
            opacity={0.36}
            lines={54}
            speed={0.8}
            spread={0.7}
            colors={THREAD_COLORS}
          />
        </div>
        <div className="acta-fade" />
      </div>

      <div className="container-x acta-inner">
        <span className="label-mono acta-label" data-reveal="down">
          06 — Unduh
        </span>
        <h2 className="h-section acta-title" data-reveal="up">
          Coba Panda di
          <br />
          <em className="serif-it tone-coral">Android-mu.</em>
        </h2>
        <p
          className="lead acta-lead"
          data-reveal="up"
          style={{ "--rd": "90ms" } as React.CSSProperties}
        >
          Unduh APK rilis {APK_VERSION} lewat Google Drive, atau baca source
          code-nya di GitHub. Tanpa akun, tanpa langganan, tanpa iklan—dan tanpa
          izin internet.
        </p>

        <div
          className="acta-actions"
          data-reveal="up"
          style={{ "--rd": "160ms" } as React.CSSProperties}
        >
          <a
            href={APK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gh-btn gh-btn--ivory acta-primary glare"
          >
            <span className="glare-sheen" aria-hidden="true" />
            <Download className="size-4" strokeWidth={2.2} aria-hidden="true" />
            <span className="gh-btn-label">Unduh APK v{APK_VERSION}</span>
            <span className="acta-primary-tag">Google Drive</span>
          </a>
          <GitHubButton variant="outline" label="Lihat source code" />
          <a href="#panda-tap" className="acta-second">
            Coba demo Panda Tap <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div
          className="acta-hash"
          data-reveal="up"
          style={{ "--rd": "210ms" } as React.CSSProperties}
        >
          <div className="acta-hash-top">
            <span className="label-mono no-rule">
              SHA-256 · Panda-{APK_VERSION}.apk
            </span>
            <button type="button" className="acta-copy" onClick={copy}>
              {copied ? (
                <Check aria-hidden="true" />
              ) : (
                <Copy aria-hidden="true" />
              )}
              <span aria-live="polite">
                <span className="sr-only">
                  Salin checksum SHA-256 APK Panda {APK_VERSION}:{" "}
                </span>
                {copied ? "Tersalin" : "Salin"}
              </span>
            </button>
          </div>
          <code className="acta-hash-code">{APK_SHA256}</code>
          <p className="acta-hash-note">
            <ShieldCheck aria-hidden="true" />
            <span>
              Periksa dengan{" "}
              <code>shasum -a 256 -c Panda-{APK_VERSION}.apk.sha256</code>{" "}
              sebelum memasang APK di perangkat.
            </span>
          </p>
        </div>

        <div
          className="acta-platforms"
          data-reveal="up"
          style={{ "--rd": "260ms" } as React.CSSProperties}
        >
          <Link href="/" className="acta-plat acta-plat--ios">
            <span className="acta-plat-icon">
              <AppleIcon />
            </span>
            <span className="acta-plat-copy">
              <span className="acta-plat-kicker">Platform lain</span>
              <strong>Panda untuk iPhone</strong>
              <small>iOS 17 atau lebih baru · SwiftUI · SwiftData</small>
            </span>
            <span className="acta-plat-go" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </Link>

          <div className="acta-plat acta-plat--android">
            <span className="acta-plat-icon">
              <AndroidIcon />
            </span>
            <span className="acta-plat-copy">
              <span className="acta-plat-kicker">Kamu di sini</span>
              <strong>Panda untuk Android</strong>
              <small>Android 10+ · Kotlin · Compose · Room</small>
            </span>
            <span className="acta-plat-badge">v{APK_VERSION}</span>
          </div>
        </div>

        <ul className="acta-tags" data-reveal="up">
          {TAGS.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      <img
        className="acta-mascot"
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
