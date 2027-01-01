import * as React from "react";
import { cn } from "@/lib/utils";

type AndroidPhoneProps = {
  children: React.ReactNode;
  className?: string;
  label?: string;
};

/**
 * Android phone mockup — graphite frame, centered punch-hole, side buttons.
 * Reuses the `.device` / `.screen` container-query primitives from phone.css.
 */
export function AndroidPhone({
  children,
  className,
  label = "Mockup ponsel Android dengan antarmuka aplikasi Panda",
}: AndroidPhoneProps) {
  return (
    <div
      className={cn("device device--android", className)}
      role="group"
      aria-label={label}
    >
      <div className="device-frame">
        <span className="device-btn device-btn--power" aria-hidden="true" />
        <span className="device-btn device-btn--volup" aria-hidden="true" />
        <span className="device-btn device-btn--voldown" aria-hidden="true" />
        <div className="screen">
          <div className="device-punch" aria-hidden="true" />
          {children}
        </div>
        <span className="device-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
