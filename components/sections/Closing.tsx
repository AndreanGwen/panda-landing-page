import { ArrowUp } from "lucide-react";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { GitHubButton } from "@/components/GitHubButton";

function Spark() {
  return (
    <svg className="closing-spark" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.62 6.6 4.78 10.78 12 12-7.22 1.22-11.38 5.4-12 12-.62-6.6-4.78-10.78-12-12C7.22 10.78 11.38 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Closing() {
  const item = (accent: boolean) => (
    <span className={accent ? "closing-marq-item is-accent" : "closing-marq-item"}>
      Make it Panda <Spark />
    </span>
  );

  return (
    <section className="closing" aria-label="Panda — uang rapi, pikiran tenang">
      <div className="closing-marquee" aria-hidden="true">
        <ScrollVelocity
          rows={[
            {
              baseVelocity: 30,
              className: "closing-row",
              content: (
                <>
                  {item(false)}
                  {item(true)}
                  {item(false)}
                </>
              ),
            },
          ]}
        />
      </div>

      <div className="closing-glow" aria-hidden="true" />

      <div className="container-x closing-main">
        <div className="closing-brand" data-reveal="up">
          <img
            className="closing-mark"
            src="/brand/panda-mark-light.webp"
            alt=""
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
          />
          <span className="closing-word">Panda</span>
        </div>

        <p
          className="closing-tag"
          data-reveal="up"
          style={{ "--rd": "90ms" } as React.CSSProperties}
        >
          Uang rapi. <em className="serif-it tone-mint">Pikiran tenang.</em>
        </p>

        <div
          className="closing-actions"
          data-reveal="up"
          style={{ "--rd": "160ms" } as React.CSSProperties}
        >
          <GitHubButton variant="outline" label="Explore the Source Code" />
          <a href="#beranda" className="closing-top">
            Kembali ke atas <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
