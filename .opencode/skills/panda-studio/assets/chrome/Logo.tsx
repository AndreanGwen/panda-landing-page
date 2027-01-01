import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Brand lockup: rounded app-icon chip + display wordmark.
 * Styling lives in assets/styles/rb.css (.brand, .brand-chip, .brand-word).
 */
export function Logo({
  href,
  className,
  onClick,
}: {
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href ?? siteConfig.homeHref}
      className={cn("brand", className)}
      aria-label={`${siteConfig.name} — beranda`}
      onClick={onClick}
    >
      <span className="brand-chip">
        <img
          src={siteConfig.logoIcon}
          alt=""
          width={32}
          height={32}
          decoding="async"
        />
      </span>
      <span className="brand-word">{siteConfig.name}</span>
    </a>
  );
}
