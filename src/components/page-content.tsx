import { ScrollReveal } from "./scroll-reveal";
import type { ReactNode } from "react";
import { Footer } from "./footer";
import { SectionProgress } from "./section-progress";

export function PageContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ScrollReveal
      className={className ? `page-content ${className}` : "page-content"}
    >
      {children}
      <Footer />
      <SectionProgress />
    </ScrollReveal>
  );
}
