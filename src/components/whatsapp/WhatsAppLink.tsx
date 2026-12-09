import type { ReactNode } from "react";
import { whatsappMessage } from "@/content/home";
import type { CtaLocation } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { buttonClassName, type ButtonStyleProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

interface WhatsAppLinkProps extends ButtonStyleProps {
  /** Where the CTA lives on the page; reported to analytics. */
  location: CtaLocation;
  children: ReactNode;
  message?: string;
  /** Overrides the button styles entirely (e.g. floating button). */
  className?: string;
  ariaLabel?: string;
}

// Every WhatsApp CTA must use this component so each click is tracked as a conversion.
export function WhatsAppLink({
  location,
  children,
  message = whatsappMessage,
  className,
  ariaLabel,
  ...styleProps
}: WhatsAppLinkProps) {
  return (
    <TrackedLink
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? buttonClassName(styleProps)}
      aria-label={ariaLabel}
      event="whatsapp_click"
      eventParams={{ cta_location: location }}
    >
      <WhatsAppIcon />
      {children}
    </TrackedLink>
  );
}
