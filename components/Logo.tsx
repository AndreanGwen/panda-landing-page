import { cn } from "@/lib/utils";

export function Logo({
  href = "#beranda",
  className,
  onClick,
}: {
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      className={cn("brand", className)}
      aria-label="Panda — kembali ke beranda"
      onClick={onClick}
    >
      <span className="brand-chip">
        <img
          src="/brand/panda-icon.webp"
          alt=""
          width={32}
          height={32}
          decoding="async"
        />
      </span>
      <span className="brand-word">Panda</span>
    </a>
  );
}
