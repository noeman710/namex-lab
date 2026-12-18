import { NavigationLink } from "@/components/transitions/transition-link";
import "@/styles/legal.css";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import { PageContent } from "@/components/page-content";
import { TextAnchor } from "@/components/transitions/color-layers";
import { Section } from "@/components/ui";
import { email } from "@/content/studio";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <PageContent className="terms-page">
      <PhotoHero title="Terms of Service" art="lab" next="overview">
        <p>
          Last updated <time dateTime="2026-12-17">December 17, 2026</time>
        </p>
      </PhotoHero>
      <Section
        id="overview"
        title="01. Introduction"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Welcome to Namexlab, a digital product laboratory where ideas take
            form. These Terms of Service govern your access to and use of our
            website, digital experiences, products and professional services.
          </p>
          <p>
            “Namexlab,” “we,” “us” and “our” refer to the business operating
            under the Namexlab brand. “You” and “your” refer to visitors,
            clients and anyone who uses our services.
          </p>
          <p>
            By accessing our website or using our services, you agree to the
            terms that apply to your use. If you disagree, please stop using the
            website or the relevant services.
          </p>
        </div>
      </Section>
      <Section
        id="services"
        title="02. Our Services"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We help clients plan, design, build and test digital products. Our
            services may include the following.
          </p>
          <ul>
            <li>Digital product design and development</li>
            <li>
              User experience and interface design, including interactive
              experiences
            </li>
            <li>Website and application development</li>
            <li>Software as a service (SaaS) development</li>
            <li>Digital strategy and consulting</li>
            <li>Technology research and innovation</li>
            <li>Prototyping and product experiments</li>
            <li>Custom digital solutions</li>
          </ul>
          <p>
            For each project, both parties approve a proposal, quotation or
            service agreement that sets out the scope, deliverables,
            responsibilities, fees and timeline.
          </p>
        </div>
      </Section>
      <Section id="use" title="03. Website Usage" className="editorial-split">
        <div className="prose">
          <p>
            Use our website responsibly and follow applicable laws. We prohibit
            the following activities.
          </p>
          <ul>
            <li>
              Using the website for fraud or other unlawful or harmful purposes
            </li>
            <li>
              Attempting to access systems or information without authorization
            </li>
            <li>
              Copying, reproducing or distributing protected content without
              permission
            </li>
            <li>Introducing malicious software or disrupting the website</li>
            <li>Misrepresenting your identity or relationship with Namexlab</li>
            <li>Infringing anyone’s intellectual property or privacy rights</li>
          </ul>
          <p>
            If we identify misuse or a security risk, we may restrict access as
            permitted by law.
          </p>
        </div>
      </Section>
      <Section
        id="engagement"
        title="04. Project Engagement"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We begin by discussing your goals, requirements and expectations. A
            project is confirmed when both parties approve the scope, commercial
            terms and relevant agreement.
          </p>
          <p>
            Requests outside the agreed scope may change the price, resources or
            delivery schedule. We’ll explain any adjustments and agree on them
            with you before starting the additional work.
          </p>
        </div>
      </Section>
      <Section
        id="responsibilities"
        title="05. Client Responsibilities"
        className="editorial-split"
      >
        <div className="prose">
          <p>As a client, you are responsible for the following.</p>
          <ul>
            <li>Giving us accurate and complete project information</li>
            <li>
              Providing the content, materials and access permissions we need
            </li>
            <li>Sending feedback and approvals by the agreed deadlines</li>
            <li>
              Ensuring that materials you supply respect third-party rights
            </li>
            <li>Meeting the agreed payment terms and project requirements</li>
          </ul>
          <p>
            If information, feedback or approvals arrive late, we may need to
            adjust the delivery schedule.
          </p>
        </div>
      </Section>
      <Section
        id="payments"
        title="06. Pricing and Payments"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Our fees reflect the scope and complexity of the project, its
            requirements and the resources it needs. Your project agreement
            specifies the payment schedule, deposits, milestones, applicable
            taxes and accepted payment methods.
          </p>
          <p>
            If a payment is overdue, we may pause work or withhold materials we
            have yet to deliver, but only if both the agreement and applicable
            law allow it.
          </p>
          <p>Work outside the approved scope may carry a separate charge.</p>
        </div>
      </Section>
      <Section
        id="revisions"
        title="07. Revisions and Approvals"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Your service agreement specifies how many revisions are included.
            Revisions must follow the approved project direction and scope.
            Significant changes to concepts, designs or functionality you have
            already approved may count as additional work.
          </p>
          <p>
            Please give final approval in writing before we treat the relevant
            deliverables as accepted. This process does not limit your statutory
            rights.
          </p>
        </div>
      </Section>
      <Section
        id="rights"
        title="08. Intellectual Property"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Applicable intellectual property laws protect the Namexlab name,
            logo, visual identity, website content, original graphics, designs
            and proprietary materials.
          </p>
          <p>
            Unless we agree otherwise in writing, the following rules apply.
          </p>
          <ul>
            <li>
              We retain ownership of our pre-existing methods, internal tools,
              reusable components, frameworks and proprietary technologies.
            </li>
            <li>You retain ownership of the original materials you provide.</li>
            <li>
              After full payment, we transfer ownership of the final
              deliverables or grant you usage rights as specified in the project
              agreement.
            </li>
            <li>
              We retain ownership of unused concepts, exploratory designs and
              rejected proposals.
            </li>
            <li>
              Third-party assets remain subject to their respective licenses.
            </li>
          </ul>
          <p>
            These Terms do not authorize you to reproduce the Namexlab brand or
            use it commercially without our prior written permission.
          </p>
        </div>
      </Section>
      <Section
        id="confidentiality"
        title="09. Confidentiality"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We expect both parties to protect confidential information exchanged
            during a project. Neither party will share it with unauthorized
            third parties unless disclosure is necessary to provide the agreed
            services, the relevant party authorizes it or the law requires it.
          </p>
          <p>
            A separate non-disclosure agreement may set out additional
            obligations.
          </p>
        </div>
      </Section>
      <Section
        id="portfolio"
        title="10. Portfolio and Project Representation"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We may ask for permission to feature completed projects on our
            website or in our portfolio, case studies, presentations or
            promotional materials.
          </p>
          <p>
            We will not publicly disclose confidential projects, unreleased
            products or sensitive business information without appropriate
            authorization. Please record any specific publicity restrictions in
            the service agreement.
          </p>
        </div>
      </Section>
      <Section
        id="technologies"
        title="11. Third-Party Technologies"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Our services may use third-party platforms, APIs, hosting services,
            software libraries, artificial intelligence tools, fonts and other
            licensed technologies. Providers may set their own terms, prices and
            licensing conditions.
          </p>
          <p>
            We are not responsible for changes, discontinuations or
            interruptions that third-party providers cause independently, except
            where our agreements or applicable law make us responsible.
          </p>
        </div>
      </Section>
      <Section
        id="experimentation"
        title="12. Artificial Intelligence and Experimentation"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We may use artificial intelligence (AI), automation and experimental
            technologies in research, design and development. Where relevant, we
            follow project requirements, confidentiality obligations and
            applicable data protection laws when using these tools.
          </p>
          <p>
            Experimental features, prototypes and AI-generated results may have
            limitations. They may need further testing, verification or
            refinement before use in production.
          </p>
        </div>
      </Section>
      <Section
        id="delivery"
        title="13. Project Delivery and Maintenance"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We deliver each project according to the milestones and requirements
            in the approved service agreement.
          </p>
          <p>
            Ongoing maintenance, hosting, technical support, updates and future
            improvements are included only if the agreement expressly covers
            them. After delivery, we can arrange additional support or
            development under a separate maintenance or service agreement.
          </p>
        </div>
      </Section>
      <Section
        id="cancellation"
        title="14. Cancellation and Refunds"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Your project agreement and applicable law determine the cancellation
            and refund terms. If a project is canceled, we may charge for work
            already completed, resources already committed and approved expenses
            where the law permits.
          </p>
          <p>
            You retain all mandatory consumer rights to cancel, withdraw or
            receive a refund.
          </p>
        </div>
      </Section>
      <Section
        id="privacy"
        title="15. Privacy and Data Protection"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We handle personal information collected through our website and
            services in accordance with applicable data protection laws and our{" "}
            <NavigationLink href="/privacy">Privacy Policy</NavigationLink>.
          </p>
          <p>
            The policy explains how we collect, process and store personal
            information and describes your privacy rights.
          </p>
        </div>
      </Section>
      <Section
        id="access"
        title="16. Website Availability"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We aim to keep our website reliable, accessible and secure. We
            cannot guarantee uninterrupted access, compatibility with every
            device or browser, or a website free of technical errors.
          </p>
          <p>
            We may update, maintain, change or temporarily suspend parts of the
            website when necessary.
          </p>
        </div>
      </Section>
      <Section
        id="liability"
        title="17. Limitation of Liability"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We provide professional services with reasonable care and attention
            to quality. We cannot guarantee specific commercial results,
            including revenue growth, market performance or business success.
          </p>
          <p>
            To the extent permitted by law, we are not liable for indirect or
            consequential losses arising from circumstances outside our
            contractual responsibilities.
          </p>
          <p>
            Nothing in these Terms excludes or limits liability where the law
            prohibits us from doing so.
          </p>
        </div>
      </Section>
      <Section
        id="force-majeure"
        title="18. Force Majeure"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            To the extent permitted by law, neither party is responsible for
            delays or failures caused by events beyond its reasonable control.
            Examples include natural disasters, major infrastructure failures,
            telecommunications outages and government restrictions.
          </p>
          <p>
            The affected party should tell the other party about foreseeable
            delays. Both parties should work together to minimize disruption.
          </p>
        </div>
      </Section>
      <Section
        id="updates"
        title="19. Changes to These Terms"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We may revise these Terms as our services, operations, technologies
            or legal obligations change. We will publish the latest version on
            this website with its revision date.
          </p>
          <p>
            Updates do not automatically change existing project contracts.
            Changes to those contracts require the necessary consent or another
            legal basis.
          </p>
        </div>
      </Section>
      <Section
        id="law"
        title="20. Governing Law and Dispute Resolution"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            The laws of the jurisdiction where the legal entity operating
            Namexlab is registered govern these Terms, subject to any mandatory
            legal protections.
          </p>
          <p>
            If a dispute arises, we encourage both parties to speak directly and
            seek a fair resolution before starting formal legal proceedings.
          </p>
        </div>
      </Section>
      <Section id="contact" title="21. Contact Us" className="editorial-split">
        <div className="prose">
          <p>
            If you have questions about these Terms, our services or a project,
            email <TextAnchor href={"mailto:" + email}>{email}</TextAnchor> or
            use our{" "}
            <NavigationLink href="/contact">contact page</NavigationLink>.
          </p>
          <p>
            <strong>Namexlab</strong>
            <br />
            <TextAnchor href="https://www.namexlab.com">
              www.namexlab.com
            </TextAnchor>
            <br />
            <em>Where ideas take form.</em>
          </p>
          <p>All rights reserved.</p>
        </div>
      </Section>
    </PageContent>
  );
}
