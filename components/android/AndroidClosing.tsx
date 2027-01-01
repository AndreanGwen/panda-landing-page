import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { GitHubButton } from "@/components/GitHubButton";
import { AppleIcon } from "@/components/icons/PlatformIcons";

function Spark() {
  return (
    <svg className="aclose-spark" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.62 6.6 4.78 10.78 12 12-7.22 1.22-11.38 5.4-12 12-.62-6.6-4.78-10.78-12-12C7.22 10.78 11.38 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AndroidClosing() {
  const item = (accent: boolean) => (
    <span
      className={
        accent ? "aclose-marq-item is-accent" : "aclose-marq-item"
      }
    >
      Make it Panda <Spark />
    </span>
  );

  return (
    <section
      className="aclose"
      aria-label="Panda untuk Android — uang rapi, pikiran tenang"
    >
      <div className="aclose-marquee" aria-hidden="true">
        <ScrollVelocity
          rows={[
            {
              baseVelocity: 30,
              className: "aclose-row",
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

      <div className="aclose-glow" aria-hidden="true" />

      <div className="container-x aclose-main">
        <div className="aclose-brand" data-reveal="up">
          <img
            className="aclose-mark"
            src="/brand/panda-mark-ink.webp"
            alt=""
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
          />
          <span className="aclose-word">Panda</span>
        </div>

        <p
          className="aclose-tag"
          data-reveal="up"
          style={{ "--rd": "90ms" } as React.CSSProperties}
        >
          Uang rapi. <em className="serif-it tone-mint">Pikiran tenang.</em>
        </p>

        <div
          className="aclose-actions"
          data-reveal="up"
          style={{ "--rd": "160ms" } as React.CSSProperties}
        >
          <GitHubButton variant="outline" label="Explore the Source Code" />
          <Link href="/" className="aclose-ios">
            <AppleIcon />
            Panda untuk iOS
          </Link>
          <a href="#beranda" className="aclose-top">
            Kembali ke atas <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
