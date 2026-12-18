import { NavigationLink } from "@/components/transitions/transition-link";
import "@/styles/legal.css";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import { PageContent } from "@/components/page-content";
import { TextAnchor } from "@/components/transitions/color-layers";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PageContent className="terms-page">
      <PhotoHero title="Privacy Policy" art="journal" next="overview">
        <p>
          Last updated: <time dateTime="2026-12-17">December 17, 2026</time>
        </p>
      </PhotoHero>
      <Section
        id="overview"
        title="01. Introduction"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            At NameXLab, we believe that meaningful digital experiences begin
            with trust.
          </p>
          <p>
            We respect your privacy and recognize the importance of protecting
            your personal information. This Privacy Policy explains how we
            collect, use, store and protect information when you visit our
            website, interact with our digital experiences or engage with our
            services.
          </p>
          <p>
            This policy applies to website visitors, prospective clients,
            business partners, job applicants and individuals who communicate
            with NameXLab.
          </p>
        </div>
      </Section>
      <Section
        id="who-we-are"
        title="02. Who We Are"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            NameXLab is a digital solution laboratory that combines strategy,
            design and technology to create meaningful digital products and
            experiences.
          </p>
          <p>
            Our services include SaaS development, custom digital solutions,
            blockchain and Web3, strategy and design, web experiences, growth
            and marketing, and immersive experiences.
          </p>
        </div>
      </Section>
      <Section
        id="information"
        title="03. Information We Collect"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Depending on how you interact with our website and services, we may
            collect the following categories of information.
          </p>
          <h3 className="font-semibold">Personal Information</h3>
          <ul>
            <li>Full name.</li>
            <li>Email address.</li>
            <li>Phone number.</li>
            <li>Company name and professional role.</li>
            <li>
              Information submitted through contact or project inquiry forms.
            </li>
          </ul>
          <h3 className="font-semibold">Project Information</h3>
          <ul>
            <li>Business requirements and objectives.</li>
            <li>Project descriptions and budgets.</li>
            <li>Documents and materials voluntarily shared with us.</li>
            <li>Communication and collaboration records.</li>
          </ul>
          <h3 className="font-semibold">Technical Information</h3>
          <ul>
            <li>IP address.</li>
            <li>Browser type and version.</li>
            <li>Device and operating system information.</li>
            <li>Language preferences.</li>
            <li>Website access dates and times.</li>
            <li>Technical error and performance information.</li>
          </ul>
          <h3 className="font-semibold">Recruitment Information</h3>
          <p>
            When you apply for a career opportunity, we may collect your CV,
            portfolio, professional experience, educational background and other
            relevant application details.
          </p>
        </div>
      </Section>
      <Section
        id="collection"
        title="04. How We Collect Information"
        className="editorial-split"
      >
        <div className="prose">
          <p>Information may be collected when you:</p>
          <ul>
            <li>Visit or interact with our website.</li>
            <li>Submit a contact or project inquiry form.</li>
            <li>Request a consultation or quotation.</li>
            <li>Communicate with our team.</li>
            <li>Apply for a career opportunity.</li>
            <li>Subscribe to updates, where available.</li>
            <li>Engage with our professional services.</li>
          </ul>
          <p>
            Certain technical information may also be collected automatically
            through hosting infrastructure, cookies or other technologies used
            on our website.
          </p>
          <p>
            Required information will be identified at the point of collection.
            If you choose not to provide it, we may be unable to respond to your
            request or deliver the relevant service.
          </p>
        </div>
      </Section>
      <Section
        id="use"
        title="05. How We Use Your Information"
        className="editorial-split"
      >
        <div className="prose">
          <p>We process personal information for purposes including:</p>
          <ul>
            <li>Responding to inquiries and communication.</li>
            <li>Understanding project requirements.</li>
            <li>Preparing proposals and quotations.</li>
            <li>Delivering and managing professional services.</li>
            <li>Improving website functionality and user experience.</li>
            <li>Maintaining website security and performance.</li>
            <li>Managing recruitment and career applications.</li>
            <li>Sending relevant communications where permitted.</li>
            <li>Meeting contractual and legal obligations.</li>
          </ul>
          <p>
            We aim to collect only information that is relevant to the intended
            purpose.
          </p>
        </div>
      </Section>
      <Section
        id="legal-basis"
        title="06. Legal Basis for Processing"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Depending on the circumstances and applicable legislation, we
            process personal information based on:
          </p>
          <ul>
            <li>
              <strong>Consent:</strong> When you voluntarily agree to specific
              processing activities.
            </li>
            <li>
              <strong>Contractual necessity:</strong> When processing is
              required to prepare or perform an agreement with you.
            </li>
            <li>
              <strong>Legitimate interests:</strong> When processing supports
              reasonable business purposes without overriding your privacy
              rights.
            </li>
            <li>
              <strong>Legal obligations:</strong> When processing is required by
              applicable laws or regulations.
            </li>
          </ul>
          <p>
            Where processing relies on consent, you may withdraw that consent at
            any time.
          </p>
        </div>
      </Section>
      <Section
        id="cookies"
        title="07. Cookies and Similar Technologies"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Our website may use cookies, local storage and similar technologies
            to support functionality, remember preferences, maintain security
            and understand website performance.
          </p>
          <p>These technologies may include:</p>
          <ul>
            <li>
              <strong>Essential cookies:</strong> Necessary for basic website
              functionality and security.
            </li>
            <li>
              <strong>Preference cookies:</strong> Used to remember selected
              settings.
            </li>
            <li>
              <strong>Analytics cookies:</strong> Used to understand website
              usage and performance.
            </li>
            <li>
              <strong>Marketing cookies:</strong> Used for relevant marketing
              activities, where implemented.
            </li>
          </ul>
          <p>
            Non-essential technologies will be subject to applicable consent
            requirements.
          </p>
          <p>
            You may manage your preferences through our cookie settings, where
            available, or through your browser settings.
          </p>
          <p>
            Further information about the technologies used on our website will
            be provided in our{" "}
            <NavigationLink href="/cookies">Cookie Policy</NavigationLink>.
          </p>
        </div>
      </Section>
      <Section
        id="interactions"
        title="08. Interactive and Immersive Experiences"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            NameXLab creates interactive digital experiences that respond to
            movement, scrolling, navigation and user input.
          </p>
          <p>
            These interactions may involve cursor-responsive animations, visual
            transformations, interactive artwork and immersive content.
          </p>
          <p>
            Processing an interaction locally within your browser does not
            necessarily mean that personal information is collected or
            transmitted to NameXLab.
          </p>
          <p>
            Where interaction data is recorded, transmitted or used for
            analytics, it will be handled in accordance with this Privacy Policy
            and applicable consent requirements.
          </p>
        </div>
      </Section>
      <Section
        id="sharing"
        title="09. Sharing Personal Information"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We do not disclose personal information without an appropriate
            purpose and legal basis.
          </p>
          <p>Where necessary, information may be shared with:</p>
          <ul>
            <li>Authorized NameXLab team members.</li>
            <li>Website hosting and infrastructure providers.</li>
            <li>Communication and collaboration platforms.</li>
            <li>Analytics and performance service providers, where used.</li>
            <li>Technology partners and authorized subcontractors.</li>
            <li>
              Professional advisers and legal authorities, where required.
            </li>
          </ul>
          <p>
            Access to personal information is limited according to the
            requirements of the relevant activity.
          </p>
        </div>
      </Section>
      <Section
        id="third-party-services"
        title="10. Third-Party Services"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Our website and professional services may incorporate third-party
            software, platforms, APIs, embedded content and external links.
          </p>
          <p>
            These services may process information according to their own
            privacy policies.
          </p>
          <p>
            NameXLab is not responsible for the independent privacy practices of
            external websites or services outside its control.
          </p>
          <p>
            We encourage users to review the relevant privacy policies before
            sharing personal information with third-party platforms.
          </p>
        </div>
      </Section>
      <Section
        id="artificial-intelligence"
        title="11. Artificial Intelligence and Emerging Technologies"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            As a digital solution laboratory, NameXLab may use artificial
            intelligence, automation and emerging technologies to support
            research, design, development and operational activities.
          </p>
          <p>
            Where personal information is processed through these technologies,
            its use must be consistent with applicable privacy requirements,
            contractual obligations and authorized processing purposes.
          </p>
          <p>
            The handling of confidential client information through third-party
            AI services is subject to the relevant project agreement and data
            protection requirements.
          </p>
        </div>
      </Section>
      <Section
        id="confidentiality"
        title="12. Client Data and Confidentiality"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            During professional engagements, NameXLab may receive confidential
            business information, product specifications, technical
            documentation and personal information.
          </p>
          <p>
            Such information is processed according to the agreed project
            requirements and applicable confidentiality obligations.
          </p>
          <p>
            Where NameXLab processes personal information on behalf of a client,
            additional responsibilities may be established through a separate
            data processing agreement.
          </p>
          <p>
            Client information is not automatically authorized for public
            disclosure, portfolio publication or promotional use.
          </p>
        </div>
      </Section>
      <Section
        id="transfers"
        title="13. International Data Transfers"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Some technology providers, infrastructure services or collaboration
            partners may operate outside the country in which NameXLab is
            established.
          </p>
          <p>
            Where personal information is transferred internationally,
            appropriate legal requirements and safeguards must be applied,
            including regulatory authorizations where required.
          </p>
          <p>
            Information about relevant destinations, recipients and transfer
            safeguards may be requested through our official contact channels.
          </p>
        </div>
      </Section>
      <Section
        id="retention"
        title="14. Data Retention"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Personal information is retained only for as long as reasonably
            necessary to fulfill its intended purpose, meet contractual
            obligations, resolve disputes or comply with legal requirements.
          </p>
          <p>
            Retention periods depend on the nature of the information and the
            purpose for which it was collected.
          </p>
          <p>
            When information is no longer required, it should be securely
            deleted or anonymized, subject to applicable legal obligations.
          </p>
        </div>
      </Section>
      <Section
        id="security"
        title="15. Data Security"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            NameXLab is committed to protecting personal information through
            appropriate technical and organizational measures.
          </p>
          <p>These measures are intended to reduce the risks of:</p>
          <ul>
            <li>Unauthorized access.</li>
            <li>Accidental loss or disclosure.</li>
            <li>Unauthorized modification.</li>
            <li>Misuse of personal information.</li>
            <li>Security breaches.</li>
          </ul>
          <p>
            However, no digital system or method of electronic transmission can
            be guaranteed to be completely secure.
          </p>
        </div>
      </Section>
      <Section
        id="rights"
        title="16. Your Privacy Rights"
        className="editorial-split"
      >
        <div className="prose">
          <p>Depending on applicable legislation, you may have the right to:</p>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Correct inaccurate or incomplete information.</li>
            <li>Request deletion of information where legally permitted.</li>
            <li>Object to certain processing activities.</li>
            <li>Request restrictions on processing.</li>
            <li>Withdraw previously provided consent.</li>
            <li>Request data portability where applicable.</li>
            <li>
              Submit a complaint to the relevant data protection authority.
            </li>
          </ul>
          <p>
            To exercise your rights, please contact us through our
            website&apos;s{" "}
            <NavigationLink href="/contact">Contact page</NavigationLink>.
          </p>
          <p>
            We may request reasonable identity verification before processing
            your request.
          </p>
        </div>
      </Section>
      <Section
        id="children"
        title="17. Children's Privacy"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            Our website and professional services are intended for a general
            professional and business audience and are not specifically directed
            toward children.
          </p>
          <p>
            We do not intentionally seek to collect children&apos;s personal
            information without an appropriate legal basis or parental
            authorization where required.
          </p>
          <p>
            If you believe that a child has submitted personal information
            inappropriately, please contact us.
          </p>
        </div>
      </Section>
      <Section
        id="legislation"
        title="18. Applicable Data Protection Legislation"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            NameXLab is committed to handling personal information in accordance
            with applicable data protection legislation.
          </p>
          <p>
            Where applicable, this includes Moroccan Law No. 09-08 concerning
            the protection of individuals with regard to the processing of
            personal data, as well as the European General Data Protection
            Regulation (GDPR).
          </p>
          <p>
            Individuals may exercise their privacy rights and submit complaints
            to the relevant data protection authority in accordance with
            applicable legislation.
          </p>
        </div>
      </Section>
      <Section
        id="updates"
        title="19. Changes to This Privacy Policy"
        className="editorial-split"
      >
        <div className="prose">
          <p>
            We may update this Privacy Policy to reflect changes in our website,
            services, technologies, business operations or legal obligations.
          </p>
          <p>
            The latest version will be available on our website, together with
            its revision date.
          </p>
          <p>
            Where required, significant changes will be communicated through
            appropriate channels.
          </p>
        </div>
      </Section>
      <Section id="contact" title="20. Contact Us" className="editorial-split">
        <div className="prose">
          <p>
            If you have questions about this Privacy Policy, the processing of
            your personal information or your privacy rights, please reach out
            through our website&apos;s{" "}
            <NavigationLink href="/contact">Contact page</NavigationLink>.
          </p>
          <p>
            <strong>NameXLab</strong>
          </p>
          <p>
            <TextAnchor href="https://www.namexlab.com">
              www.namexlab.com
            </TextAnchor>
          </p>
          <p>
            <em>Where ideas take form.</em>
          </p>
          <p>All rights reserved.</p>
        </div>
      </Section>
    </PageContent>
  );
}
