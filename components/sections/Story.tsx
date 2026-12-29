"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { Phone } from "@/components/phone/Phone";
import {
  GoalScreen,
  HomeScreen,
  InboxScreen,
  SubscriptionsScreen,
} from "@/components/phone/screens";
import { STORY } from "@/lib/content";
import { initGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

function Screen({ kind }: { kind: (typeof STORY)[number]["screen"] }) {
  if (kind === "home") return <HomeScreen />;
  if (kind === "inbox") return <InboxScreen mode="draft" />;
  if (kind === "subscriptions") return <SubscriptionsScreen />;
  return <GoalScreen />;
}

export function Story() {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const { gsap } = initGsap();
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const distance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="sehari" className="story" aria-label="Sehari bersama Panda">
      <div ref={wrapRef} className="story-wrap">
        <div className="story-viewport">
          <div ref={trackRef} className="story-track">
            <article className="story-opener">
              <div className="story-opener-inner">
                <span className="label-mono">04 — Sehari bersama Panda</span>
                <h2 className="story-opener-title display-1">
                  Dari kopi pagi
                  <br />
                  sampai{" "}
                  <em className="serif-it tone-mint">mimpi malam.</em>
                </h2>
                <p className="lead">
                  Empat momen dalam satu hari, satu aplikasi yang selalu tahu ke
                  mana uangmu pergi.
                </p>
                <span className="story-drag" aria-hidden="true">
                  <span className="story-drag-icon">
                    <ArrowRight />
                  </span>
                  <span>Gulir untuk mengikuti hari</span>
                </span>
              </div>

              <div className="story-dial" aria-hidden="true">
                <span className="story-dial-orbit" />
                <span className="story-dial-orbit story-dial-orbit--inner" />
                <span className="story-dial-dot story-dial-dot--1" />
                <span className="story-dial-dot story-dial-dot--2" />
                <span className="story-dial-dot story-dial-dot--3" />
                <span className="story-dial-dot story-dial-dot--4" />
                <span className="story-dial-center">
                  <b>24</b>
                  <small>jam</small>
                </span>
              </div>
            </article>

            {STORY.map((item, i) => {
              const [first, ...rest] = item.title.split(" ");
              return (
                <article
                  key={item.time}
                  className={cn(
                    "story-panel",
                    `story-panel--${item.accent}`,
                    i % 2 === 1 && "is-flipped"
                  )}
                >
                  <span className="story-ghost" aria-hidden="true">
                    {item.time}
                  </span>
                  <div className="story-panel-inner">
                    <div className="story-text">
                      <div className="story-meta">
                        <span className="story-index">
                          {item.index} / 04
                        </span>
                        <span className="story-time">{item.time}</span>
                      </div>
                      <h3 className="story-title">
                        {first}{" "}
                        <em className="serif-it story-em">
                          {rest.join(" ")}
                        </em>
                      </h3>
                      <p className="story-body">{item.body}</p>
                      <ul className="story-chips">
                        {item.chips.map((chip) => (
                          <li key={chip}>
                            <Check aria-hidden="true" />
                            {chip}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="story-visual">
                      <div className="story-orbit" aria-hidden="true" />
                      <div className="story-phone">
                        <div className="story-phone-float">
                          <Phone label={`Layar Panda: ${item.title}`}>
                            <Screen kind={item.screen} />
                          </Phone>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="story-hud" aria-hidden="true">
            <span className="story-hud-line">
              <span ref={progressRef} />
            </span>
            <span className="story-hud-label">Sehari bersama Panda</span>
          </div>
        </div>
      </div>
    </section>
  );
}
