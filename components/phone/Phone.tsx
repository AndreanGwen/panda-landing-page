import * as React from "react";
import { cn } from "@/lib/utils";

type PhoneProps = {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  dark?: boolean;
  label?: string;
};

/**
 * iPhone mockup — titanium frame, dynamic island, container-query sizing.
 * Everything inside scales from the device width (`cqw`).
 */
export function Phone({
  children,
  className,
  screenClassName,
  dark = false,
  label = "Mockup iPhone dengan antarmuka aplikasi Panda",
}: PhoneProps) {
  return (
    <div className={cn("device", className)} role="group" aria-label={label}>
      <div className="device-frame">
        <span className="device-btn device-btn--action" aria-hidden="true" />
        <span className="device-btn device-btn--volup" aria-hidden="true" />
        <span className="device-btn device-btn--voldown" aria-hidden="true" />
        <span className="device-btn device-btn--power" aria-hidden="true" />
        <div className={cn("screen", dark && "screen--dark", screenClassName)}>
          <div className="screen-island" aria-hidden="true">
            <i />
          </div>
          {children}
        </div>
        <span className="device-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
