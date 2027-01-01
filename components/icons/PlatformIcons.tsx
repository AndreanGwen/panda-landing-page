type IconProps = {
  className?: string;
};

/** Android robot mark — custom line icon to match Panda's UI set. */
export function AndroidIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 11a7 7 0 0 1 14 0" />
      <path d="M7.6 5.9 6.1 3.9M16.4 5.9l1.5-2" />
      <circle cx="9.3" cy="8.6" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="8.6" r="0.85" fill="currentColor" stroke="none" />
      <rect x="5" y="13" width="14" height="7" rx="2.4" />
      <path d="M9.2 16.6h.01M12 16.6h.01M14.8 16.6h.01" />
    </svg>
  );
}

/** Apple mark — solid silhouette for the iOS platform switch. */
export function AppleIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.7 12.9c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.5-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.2 2.6 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.1-2.3 1.2-2.4-.1 0-2.2-.9-2.3-3.4ZM14.6 6.5c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
    </svg>
  );
}
