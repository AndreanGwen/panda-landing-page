import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { BUDGET_TICKER_ITEMS } from "./content";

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

export function BudgetTicker() {
  return (
    <section
      className="ticker ticker--budget"
      aria-label="Budget per kategori sekilas"
    >
      <ul className="sr-only">
        {BUDGET_TICKER_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="ticker-tilt" aria-hidden="true">
        <ScrollVelocity
          rows={[
            {
              baseVelocity: -46,
              className: "ticker-row ticker-row--main",
              content: BUDGET_TICKER_ITEMS.map((item, i) => (
                <span className="ticker-item" key={item}>
                  <span className={i % 2 === 1 ? "is-outline" : undefined}>
                    {item}
                  </span>
                  <Spark />
                </span>
              )),
            },
          ]}
        />
      </div>
    </section>
  );
}
