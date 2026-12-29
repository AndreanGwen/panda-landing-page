import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { REPO_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

type GitHubButtonProps = {
  label?: string;
  variant?: "ivory" | "outline" | "ghost";
  className?: string;
  iconOnly?: boolean;
};

/**
 * Primary GitHub call to action.
 * React Bits' GlareHover idea + bespoke micro-interactions:
 * the mark lifts, the arrow flies out of its corner, a sheen sweeps across.
 */
export function GitHubButton({
  label = "View on GitHub",
  variant = "outline",
  className,
  iconOnly = false,
}: GitHubButtonProps) {
  return (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? "Lihat sumber Panda di GitHub (membuka tab baru)" : undefined}
      className={cn(
        "gh-btn glare",
        `gh-btn--${variant}`,
        iconOnly && "gh-btn--icon",
        className
      )}
    >
      <span className="glare-sheen" aria-hidden="true" />
      <GithubIcon className="gh-btn-mark" />
      {!iconOnly && <span className="gh-btn-label">{label}</span>}
      {!iconOnly && (
        <span className="gh-btn-arrow" aria-hidden="true">
          <ArrowUpRight className="size-4" strokeWidth={2} />
          <ArrowUpRight className="size-4" strokeWidth={2} />
        </span>
      )}
    </a>
  );
}
