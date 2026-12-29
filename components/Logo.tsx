import { cn } from "@/lib/utils";

export function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href="#beranda"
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
