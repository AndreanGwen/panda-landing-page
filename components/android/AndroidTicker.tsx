import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import {
  ANDROID_TICKER_ITEMS,
  ANDROID_TICKER_SUB,
} from "@/lib/content";

function Spark() {
  return (
    <svg className="ticker-spark" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.62 6.6 4.78 10.78 12 12-7.22 1.22-11.38 5.4-12 12-.62-6.6-4.78-10.78-12-12C7.22 10.78 11.38 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AndroidTicker() {
  return (
    <section className="ticker aticker" aria-label="Fitur Panda Android sekilas">
      <ul className="sr-only">
        {ANDROID_TICKER_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="ticker-tilt" aria-hidden="true">
        <ScrollVelocity
          rows={[
            {
              baseVelocity: 58,
              className: "ticker-row ticker-row--main",
              content: ANDROID_TICKER_ITEMS.map((item, i) => (
                <span className="ticker-item" key={item}>
                  <span className={i % 2 === 1 ? "is-outline" : undefined}>
                    {item}
                  </span>
                  <Spark />
                </span>
              )),
            },
            {
              baseVelocity: -34,
              className: "ticker-row ticker-row--sub",
              content: ANDROID_TICKER_SUB.map((item) => (
                <span className="ticker-sub" key={item}>
                  {item}
                  <i />
                </span>
              )),
            },
          ]}
        />
      </div>
    </section>
  );
}
