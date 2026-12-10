import type { Metadata } from "next";
import Link from "next/link";
import { cta, notFound } from "@/content/common";
import { buildPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { buttonClassName } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = buildPageMetadata({
  path: "/404",
  title: notFound.title,
  description: notFound.description,
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className={styles.main}>
      <Container>
        <div className={styles.content}>
          <h1>{notFound.title}</h1>
          <p>{notFound.description}</p>
          <Link href="/" className={buttonClassName({ variant: "primary", block: true })}>
            {notFound.backHome}
          </Link>
          <WhatsAppLink location="not_found" variant="outline" block>
            {cta.primary}
          </WhatsAppLink>
        </div>
      </Container>
    </main>
  );
}
