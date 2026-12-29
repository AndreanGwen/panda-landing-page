"use client";

import * as React from "react";
import { Check, Moon, Sun } from "lucide-react";
import { Phone } from "@/components/phone/Phone";
import { HomeScreen } from "@/components/phone/screens";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const NOTES = [
  <>Hitam murni <b>#000000</b> di mode gelap</>,
  <>Kartu, grafik, dan bilah tab ikut beradaptasi</>,
  <>Pilihan tersimpan di perangkat, bukan di akun</>,
];

export function Tema() {
  const [theme, setTheme] = React.useState<"light" | "dark">("dark");
  const isDark = theme === "dark";

  return (
    <section id="tema" className="section tema">
      <div className="container-x">
        <div className="tema-head">
          <span className="label-mono" data-reveal="down">
            05 — Tampilan
          </span>
          <h2 className="h-section tema-title" data-reveal="up">
            Terang atau gelap,
            <br />
            <em className="serif-it tone-violet">sesukamu.</em>
          </h2>
          <p
            className="lead tema-lead"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            Panda mengikuti tampilan iPhone-mu, atau kamu bisa memilih Terang
            dan Gelap sendiri di Pengaturan → Tampilan. Mode gelap memakai
            kanvas hitam murni yang nyaman di mata.
          </p>
        </div>

        <div
          className={cn("tema-stage", isDark ? "is-dark" : "is-light")}
          data-reveal="scale"
        >
          <div className="tema-sky" aria-hidden="true">
            <span className="tema-sky-layer tema-sky-layer--night" />
            <span className="tema-sky-layer tema-sky-layer--day" />
            <span className="tema-stars" />
            <span className="tema-orb tema-orb--moon" />
            <span className="tema-orb tema-orb--sun" />
          </div>

          <div className="tema-ui">
            <Tabs
              value={theme}
              onValueChange={(value) => setTheme(value as "light" | "dark")}
            >
              <TabsList aria-label="Pilih tampilan aplikasi Panda">
                <TabsTrigger value="light">
                  <Sun aria-hidden="true" className="size-4" /> Terang
                </TabsTrigger>
                <TabsTrigger value="dark">
                  <Moon aria-hidden="true" className="size-4" /> Gelap
                </TabsTrigger>
              </TabsList>
              <TabsContent value="light" className="sr-only">
                Pratinjau Beranda Panda dalam mode terang.
              </TabsContent>
              <TabsContent value="dark" className="sr-only">
                Pratinjau Beranda Panda dalam mode gelap.
              </TabsContent>
            </Tabs>
            <span className="tema-hint">Coba ganti tampilan</span>
          </div>

          <div className="tema-phone">
            <div className="tema-phone-float">
              <div className="tema-screens">
                <div
                  className={cn("tema-screen", !isDark && "is-on")}
                  aria-hidden={isDark}
                >
                  <Phone
                    label="Beranda Panda mode terang"
                    className="tema-phone-light"
                  >
                    <HomeScreen theme="light" />
                  </Phone>
                </div>
                <div
                  className={cn("tema-screen", isDark && "is-on")}
                  aria-hidden={!isDark}
                >
                  <Phone dark label="Beranda Panda mode gelap">
                    <HomeScreen theme="dark" />
                  </Phone>
                </div>
              </div>
            </div>
          </div>

          <ul className="tema-notes">
            {NOTES.map((note, i) => (
              <li key={i}>
                <Check aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>

          <span className="tema-specimen" aria-hidden="true">
            Aa
          </span>

          <div className="tema-badge" aria-hidden="true">
            <span className="tema-badge-dot" />
            <div>
              <b>{isDark ? "Mode Gelap" : "Mode Terang"}</b>
              <small>{isDark ? "#000000" : "#F2F5FC"}</small>
            </div>
          </div>

          <span className="tema-corner tema-corner--tl" aria-hidden="true" />
          <span className="tema-corner tema-corner--tr" aria-hidden="true" />
          <span className="tema-corner tema-corner--bl" aria-hidden="true" />
          <span className="tema-corner tema-corner--br" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
