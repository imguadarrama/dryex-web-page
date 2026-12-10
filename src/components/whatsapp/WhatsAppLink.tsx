import type { ReactNode } from "react";
import { whatsappMessage } from "@/content/common";
import type { CtaLocation } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClassName, type ButtonStyleProps } from "@/components/ui/button";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface WhatsAppLinkProps extends ButtonStyleProps {
  /** Where the CTA lives on the page; reported to analytics. */
  location: CtaLocation;
  children: ReactNode;
  /** Overrides the button styles entirely (e.g. floating button). */
  className?: string;
  ariaLabel?: string;
  /** Adds a trailing arrow (decorative). */
  arrow?: boolean;
}

// Every WhatsApp CTA must use this component so each click is tracked as a conversion.
export function WhatsAppLink({
  location,
  children,
  className,
  ariaLabel,
  arrow = false,
  ...styleProps
}: WhatsAppLinkProps) {
  return (
    <TrackedLink
      href={buildWhatsAppUrl(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? buttonClassName(styleProps)}
      aria-label={ariaLabel}
      event="whatsapp_click"
      eventParams={{ cta_location: location }}
    >
      <WhatsAppIcon />
      {children}
      {arrow && <ArrowIcon />}
    </TrackedLink>
  );
}
