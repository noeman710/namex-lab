import { getMessages } from "@/i18n/server";
import { NavigationLink } from "@/components/transitions/transition-link";
import "@/styles/legal.css";
import { PhotoHero } from "@/components/editorial/photo-hero";
import type { Metadata } from "next";
import { PageContent } from "@/components/page-content";
import { TextAnchor } from "@/components/transitions/color-layers";
import { Section } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).privacyPage;
  return { title: t.privacyPolicy };
}

export default async function PrivacyPage() {
  const t = (await getMessages()).privacyPage;

  return (
    <PageContent className="terms-page">
      <PhotoHero title={t.privacyPolicy} art="journal" next="overview">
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
          <p>{t.atNameXLabWeBelieveThatMeaningful}</p>
          <p>{t.weRespectYourPrivacyAndRecognize}</p>
          <p>{t.thisPolicyAppliesToWebsiteVisitors}</p>
        </div>
      </Section>
      <Section
        id="who-we-are"
        title={t.section02WhoWeAre}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.nameXLabIsADigitalSolutionLaboratory}</p>
          <p>{t.ourServicesIncludeSaaSDevelopmentCustom}</p>
        </div>
      </Section>
      <Section
        id="information"
        title={t.section03InformationWeCollect}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.dependingOnHowYouInteractWith}</p>
          <h3 className="font-semibold">{t.personalInformation}</h3>
          <ul>
            <li>{t.fullName}</li>
            <li>{t.emailAddress}</li>
            <li>{t.phoneNumber}</li>
            <li>{t.companyNameAndProfessionalRole}</li>
            <li>{t.informationSubmittedThroughContactOrProject}</li>
          </ul>
          <h3 className="font-semibold">{t.projectInformation}</h3>
          <ul>
            <li>{t.businessRequirementsAndObjectives}</li>
            <li>{t.projectDescriptionsAndBudgets}</li>
            <li>{t.documentsAndMaterialsVoluntarilySharedWith}</li>
            <li>{t.communicationAndCollaborationRecords}</li>
          </ul>
          <h3 className="font-semibold">{t.technicalInformation}</h3>
          <ul>
            <li>{t.iPAddress}</li>
            <li>{t.browserTypeAndVersion}</li>
            <li>{t.deviceAndOperatingSystemInformation}</li>
            <li>{t.languagePreferences}</li>
            <li>{t.websiteAccessDatesAndTimes}</li>
            <li>{t.technicalErrorAndPerformanceInformation}</li>
          </ul>
          <h3 className="font-semibold">{t.recruitmentInformation}</h3>
          <p>{t.whenYouApplyForACareer}</p>
        </div>
      </Section>
      <Section
        id="collection"
        title={t.section04HowWeCollectInformation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.informationMayBeCollectedWhenYou}</p>
          <ul>
            <li>{t.visitOrInteractWithOurWebsite}</li>
            <li>{t.submitAContactOrProjectInquiry}</li>
            <li>{t.requestAConsultationOrQuotation}</li>
            <li>{t.communicateWithOurTeam}</li>
            <li>{t.applyForACareerOpportunity}</li>
            <li>{t.subscribeToUpdatesWhereAvailable}</li>
            <li>{t.engageWithOurProfessionalServices}</li>
          </ul>
          <p>{t.certainTechnicalInformationMayAlsoBe}</p>
          <p>{t.requiredInformationWillBeIdentifiedAt}</p>
        </div>
      </Section>
      <Section
        id="use"
        title={t.section05HowWeUseYourInformation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weProcessPersonalInformationForPurposes}</p>
          <ul>
            <li>{t.respondingToInquiriesAndCommunication}</li>
            <li>{t.understandingProjectRequirements}</li>
            <li>{t.preparingProposalsAndQuotations}</li>
            <li>{t.deliveringAndManagingProfessionalServices}</li>
            <li>{t.improvingWebsiteFunctionalityAndUserExperience}</li>
            <li>{t.maintainingWebsiteSecurityAndPerformance}</li>
            <li>{t.managingRecruitmentAndCareerApplications}</li>
            <li>{t.sendingRelevantCommunicationsWherePermitted}</li>
            <li>{t.meetingContractualAndLegalObligations}</li>
          </ul>
          <p>{t.weAimToCollectOnlyInformation}</p>
        </div>
      </Section>
      <Section
        id="legal-basis"
        title={t.section06LegalBasisForProcessing}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.dependingOnTheCircumstancesAndApplicable}</p>
          <ul>
            <li>
              <strong>{t.consent}</strong> {t.whenYouVoluntarilyAgreeToSpecific}
            </li>
            <li>
              <strong>{t.contractualNecessity}</strong>{" "}
              {t.whenProcessingIsRequiredToPrepare}
            </li>
            <li>
              <strong>{t.legitimateInterests}</strong>{" "}
              {t.whenProcessingSupportsReasonableBusinessPurposes}
            </li>
            <li>
              <strong>{t.legalObligations}</strong>{" "}
              {t.whenProcessingIsRequiredByApplicable}
            </li>
          </ul>
          <p>{t.whereProcessingReliesOnConsentYou}</p>
        </div>
      </Section>
      <Section
        id="cookies"
        title={t.section07CookiesAndSimilarTechnologies}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.ourWebsiteMayUseCookiesLocal}</p>
          <p>{t.theseTechnologiesMayInclude}</p>
          <ul>
            <li>
              <strong>{t.essentialCookies}</strong>{" "}
              {t.necessaryForBasicWebsiteFunctionalityAnd}
            </li>
            <li>
              <strong>{t.preferenceCookies}</strong>{" "}
              {t.usedToRememberSelectedSettings}
            </li>
            <li>
              <strong>{t.analyticsCookies}</strong>{" "}
              {t.usedToUnderstandWebsiteUsageAnd}
            </li>
            <li>
              <strong>{t.marketingCookies}</strong>{" "}
              {t.usedForRelevantMarketingActivitiesWhere}
            </li>
          </ul>
          <p>{t.nonEssentialTechnologiesWillBeSubject}</p>
          <p>{t.youMayManageYourPreferencesThrough}</p>
          <p>
            {t.furtherInformationAboutTheTechnologiesUsed}{" "}
            <NavigationLink href="/cookies">{t.cookiePolicy}</NavigationLink>.
          </p>
        </div>
      </Section>
      <Section
        id="interactions"
        title={t.section08InteractiveAndImmersiveExperiences}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.nameXLabCreatesInteractiveDigitalExperiencesThat}</p>
          <p>{t.theseInteractionsMayInvolveCursorResponsive}</p>
          <p>{t.processingAnInteractionLocallyWithinYour}</p>
          <p>{t.whereInteractionDataIsRecordedTransmitted}</p>
        </div>
      </Section>
      <Section
        id="sharing"
        title={t.section09SharingPersonalInformation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weDoNotDisclosePersonalInformation}</p>
          <p>{t.whereNecessaryInformationMayBeShared}</p>
          <ul>
            <li>{t.authorizedNameXLabTeamMembers}</li>
            <li>{t.websiteHostingAndInfrastructureProviders}</li>
            <li>{t.communicationAndCollaborationPlatforms}</li>
            <li>{t.analyticsAndPerformanceServiceProvidersWhere}</li>
            <li>{t.technologyPartnersAndAuthorizedSubcontractors}</li>
            <li>{t.professionalAdvisersAndLegalAuthoritiesWhere}</li>
          </ul>
          <p>{t.accessToPersonalInformationIsLimited}</p>
        </div>
      </Section>
      <Section
        id="third-party-services"
        title={t.section10ThirdPartyServices}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.ourWebsiteAndProfessionalServicesMay}</p>
          <p>{t.theseServicesMayProcessInformationAccording}</p>
          <p>{t.nameXLabIsNotResponsibleForThe}</p>
          <p>{t.weEncourageUsersToReviewThe}</p>
        </div>
      </Section>
      <Section
        id="artificial-intelligence"
        title={t.section11ArtificialIntelligenceAndEmergingTechnologies}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.asADigitalSolutionLaboratoryNameXLab}</p>
          <p>{t.wherePersonalInformationIsProcessedThrough}</p>
          <p>{t.theHandlingOfConfidentialClientInformation}</p>
        </div>
      </Section>
      <Section
        id="confidentiality"
        title={t.section12ClientDataAndConfidentiality}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.duringProfessionalEngagementsNameXLabMayReceive}</p>
          <p>{t.suchInformationIsProcessedAccordingTo}</p>
          <p>{t.whereNameXLabProcessesPersonalInformationOn}</p>
          <p>{t.clientInformationIsNotAutomaticallyAuthorized}</p>
        </div>
      </Section>
      <Section
        id="transfers"
        title={t.section13InternationalDataTransfers}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.someTechnologyProvidersInfrastructureServicesOr}</p>
          <p>{t.wherePersonalInformationIsTransferredInternationally}</p>
          <p>{t.informationAboutRelevantDestinationsRecipientsAnd}</p>
        </div>
      </Section>
      <Section
        id="retention"
        title={t.section14DataRetention}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.personalInformationIsRetainedOnlyFor}</p>
          <p>{t.retentionPeriodsDependOnTheNature}</p>
          <p>{t.whenInformationIsNoLongerRequired}</p>
        </div>
      </Section>
      <Section
        id="security"
        title={t.section15DataSecurity}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.nameXLabIsCommittedToProtectingPersonal}</p>
          <p>{t.theseMeasuresAreIntendedToReduce}</p>
          <ul>
            <li>{t.unauthorizedAccess}</li>
            <li>{t.accidentalLossOrDisclosure}</li>
            <li>{t.unauthorizedModification}</li>
            <li>{t.misuseOfPersonalInformation}</li>
            <li>{t.securityBreaches}</li>
          </ul>
          <p>{t.howeverNoDigitalSystemOrMethod}</p>
        </div>
      </Section>
      <Section
        id="rights"
        title={t.section16YourPrivacyRights}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.dependingOnApplicableLegislationYouMay}</p>
          <ul>
            <li>{t.requestAccessToYourPersonalInformation}</li>
            <li>{t.correctInaccurateOrIncompleteInformation}</li>
            <li>{t.requestDeletionOfInformationWhereLegally}</li>
            <li>{t.objectToCertainProcessingActivities}</li>
            <li>{t.requestRestrictionsOnProcessing}</li>
            <li>{t.withdrawPreviouslyProvidedConsent}</li>
            <li>{t.requestDataPortabilityWhereApplicable}</li>
            <li>{t.submitAComplaintToTheRelevant}</li>
          </ul>
          <p>
            {t.toExerciseYourRightsPleaseContact}{" "}
            <NavigationLink href="/contact">{t.contactPage}</NavigationLink>.
          </p>
          <p>{t.weMayRequestReasonableIdentityVerification}</p>
        </div>
      </Section>
      <Section
        id="children"
        title={t.section17ChildrensPrivacy}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.ourWebsiteAndProfessionalServicesAre}</p>
          <p>{t.weDoNotIntentionallySeekTo}</p>
          <p>{t.ifYouBelieveThatAChild}</p>
        </div>
      </Section>
      <Section
        id="legislation"
        title={t.section18ApplicableDataProtectionLegislation}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.nameXLabIsCommittedToHandlingPersonal}</p>
          <p>{t.whereApplicableThisIncludesMoroccanLaw}</p>
          <p>{t.individualsMayExerciseTheirPrivacyRights}</p>
        </div>
      </Section>
      <Section
        id="updates"
        title={t.section19ChangesToThisPrivacyPolicy}
        className="editorial-split"
      >
        <div className="prose">
          <p>{t.weMayUpdateThisPrivacyPolicy}</p>
          <p>{t.theLatestVersionWillBeAvailable}</p>
          <p>{t.whereRequiredSignificantChangesWillBe}</p>
        </div>
      </Section>
      <Section
        id="contact"
        title={t.section20ContactUs}
        className="editorial-split"
      >
        <div className="prose">
          <p>
            {t.ifYouHaveQuestionsAboutThis}{" "}
            <NavigationLink href="/contact">{t.contactPage}</NavigationLink>.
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
            <em>{t.whereIdeasTakeForm}</em>
          </p>
          <p>{t.allRightsReserved}</p>
        </div>
      </Section>
    </PageContent>
  );
}
