import { getMessages } from "@/i18n/server";
import { NavigationLink } from "@/components/transitions/transition-link";
import "@/styles/legal.css";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import { PageContent } from "@/components/page-content";
import { TextAnchor } from "@/components/transitions/color-layers";
import { Section } from "@/components/ui";
import { email } from "@/content/studio";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).termsPage;
  return { title: t.termsOfService };
}

export default async function TermsPage() {
  const t = (await getMessages()).termsPage;

  return (
    <PageContent className="terms-page">
      <PhotoHero title={t.termsOfService} art="lab" next="overview">
        <p>
          {t.lastUpdated} <time dateTime="2026-12-17">{t.december172026}</time>
        </p>
      </PhotoHero>
      <Section
        id="overview"
        title={t.section01Introduction}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.welcomeToNamexlabADigitalProduct}</p>
          <p>{t.namexlabWeUsAndOurRefer}</p>
          <p>{t.byAccessingOurWebsiteOrUsing}</p>
        </div>
      </Section>
      <Section
        id="services"
        title={t.section02OurServices}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weHelpClientsPlanDesignBuild}</p>
          <ul>
            <li>{t.digitalProductDesignAndDevelopment}</li>
            <li>{t.userExperienceAndInterfaceDesignIncluding}</li>
            <li>{t.websiteAndApplicationDevelopment}</li>
            <li>{t.softwareAsAServiceSaaSDevelopment}</li>
            <li>{t.digitalStrategyAndConsulting}</li>
            <li>{t.technologyResearchAndInnovation}</li>
            <li>{t.prototypingAndProductExperiments}</li>
            <li>{t.customDigitalSolutions}</li>
          </ul>
          <p>{t.forEachProjectBothPartiesApprove}</p>
        </div>
      </Section>
      <Section
        id="use"
        title={t.section03WebsiteUsage}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.useOurWebsiteResponsiblyAndFollow}</p>
          <ul>
            <li>{t.usingTheWebsiteForFraudOr}</li>
            <li>{t.attemptingToAccessSystemsOrInformation}</li>
            <li>{t.copyingReproducingOrDistributingProtectedContent}</li>
            <li>{t.introducingMaliciousSoftwareOrDisruptingThe}</li>
            <li>{t.misrepresentingYourIdentityOrRelationshipWith}</li>
            <li>{t.infringingAnyonesIntellectualPropertyOrPrivacy}</li>
          </ul>
          <p>{t.ifWeIdentifyMisuseOrA}</p>
        </div>
      </Section>
      <Section
        id="engagement"
        title={t.section04ProjectEngagement}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weBeginByDiscussingYourGoals}</p>
          <p>{t.requestsOutsideTheAgreedScopeMay}</p>
        </div>
      </Section>
      <Section
        id="responsibilities"
        title={t.section05ClientResponsibilities}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.asAClientYouAreResponsible}</p>
          <ul>
            <li>{t.givingUsAccurateAndCompleteProject}</li>
            <li>{t.providingTheContentMaterialsAndAccess}</li>
            <li>{t.sendingFeedbackAndApprovalsByThe}</li>
            <li>{t.ensuringThatMaterialsYouSupplyRespect}</li>
            <li>{t.meetingTheAgreedPaymentTermsAnd}</li>
          </ul>
          <p>{t.ifInformationFeedbackOrApprovalsArrive}</p>
        </div>
      </Section>
      <Section
        id="payments"
        title={t.section06PricingAndPayments}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.ourFeesReflectTheScopeAnd}</p>
          <p>{t.ifAPaymentIsOverdueWe}</p>
          <p>{t.workOutsideTheApprovedScopeMay}</p>
        </div>
      </Section>
      <Section
        id="revisions"
        title={t.section07RevisionsAndApprovals}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.yourServiceAgreementSpecifiesHowMany}</p>
          <p>{t.pleaseGiveFinalApprovalInWriting}</p>
        </div>
      </Section>
      <Section
        id="rights"
        title={t.section08IntellectualProperty}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.applicableIntellectualPropertyLawsProtectThe}</p>
          <p>{t.unlessWeAgreeOtherwiseInWriting}</p>
          <ul>
            <li>{t.weRetainOwnershipOfOurPre}</li>
            <li>{t.youRetainOwnershipOfTheOriginal}</li>
            <li>{t.afterFullPaymentWeTransferOwnership}</li>
            <li>{t.weRetainOwnershipOfUnusedConcepts}</li>
            <li>{t.thirdPartyAssetsRemainSubjectTo}</li>
          </ul>
          <p>{t.theseTermsDoNotAuthorizeYou}</p>
        </div>
      </Section>
      <Section
        id="confidentiality"
        title={t.section09Confidentiality}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weExpectBothPartiesToProtect}</p>
          <p>{t.aSeparateNonDisclosureAgreementMay}</p>
        </div>
      </Section>
      <Section
        id="portfolio"
        title={t.section10PortfolioAndProjectRepresentation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weMayAskForPermissionTo}</p>
          <p>{t.weWillNotPubliclyDiscloseConfidential}</p>
        </div>
      </Section>
      <Section
        id="technologies"
        title={t.section11ThirdPartyTechnologies}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.ourServicesMayUseThirdParty}</p>
          <p>{t.weAreNotResponsibleForChanges}</p>
        </div>
      </Section>
      <Section
        id="experimentation"
        title={t.section12ArtificialIntelligenceAndExperimentation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weMayUseArtificialIntelligenceAI}</p>
          <p>{t.experimentalFeaturesPrototypesAndAIGenerated}</p>
        </div>
      </Section>
      <Section
        id="delivery"
        title={t.section13ProjectDeliveryAndMaintenance}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weDeliverEachProjectAccordingTo}</p>
          <p>{t.ongoingMaintenanceHostingTechnicalSupportUpdates}</p>
        </div>
      </Section>
      <Section
        id="cancellation"
        title={t.section14CancellationAndRefunds}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.yourProjectAgreementAndApplicableLaw}</p>
          <p>{t.youRetainAllMandatoryConsumerRights}</p>
        </div>
      </Section>
      <Section
        id="privacy"
        title={t.section15PrivacyAndDataProtection}
        className="editorial-split"
      >
        <div className="prose">
          <p>
            {t.weHandlePersonalInformationCollectedThrough}{" "}
            <NavigationLink href="/privacy">{t.privacyPolicy}</NavigationLink>.
          </p>
          <p>{t.thePolicyExplainsHowWeCollect}</p>
        </div>
      </Section>
      <Section
        id="access"
        title={t.section16WebsiteAvailability}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weAimToKeepOurWebsite}</p>
          <p>{t.weMayUpdateMaintainChangeOr}</p>
        </div>
      </Section>
      <Section
        id="liability"
        title={t.section17LimitationOfLiability}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weProvideProfessionalServicesWithReasonable}</p>
          <p>{t.toTheExtentPermittedByLaw}</p>
          <p>{t.nothingInTheseTermsExcludesOr}</p>
        </div>
      </Section>
      <Section
        id="force-majeure"
        title={t.section18ForceMajeure}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.toTheExtentPermittedByLaw2}</p>
          <p>{t.theAffectedPartyShouldTellThe}</p>
        </div>
      </Section>
      <Section
        id="updates"
        title={t.section19ChangesToTheseTerms}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weMayReviseTheseTermsAs}</p>
          <p>{t.updatesDoNotAutomaticallyChangeExisting}</p>
        </div>
      </Section>
      <Section
        id="law"
        title={t.section20GoverningLawAndDisputeResolution}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.theLawsOfTheJurisdictionWhere}</p>
          <p>{t.ifADisputeArisesWeEncourage}</p>
        </div>
      </Section>
      <Section
        id="contact"
        title={t.section21ContactUs}
        className="editorial-split"
      >
        <div className="prose">
          <p>
            {t.ifYouHaveQuestionsAboutThese}{" "}
            <TextAnchor href={"mailto:" + email}>{email}</TextAnchor>{" "}
            {t.orUseOur}{" "}
            <NavigationLink href="/contact">{t.contactPage}</NavigationLink>.
          </p>
          <p>
            <strong>Namexlab</strong>
            <br />
            <TextAnchor href="https://www.namexlab.com">
              www.namexlab.com
            </TextAnchor>
            <br />
            <em>{t.whereIdeasTakeForm}</em>
          </p>
          <p>{t.allRightsReserved}</p>
        </div>
      </Section>
    </PageContent>
  );
}
