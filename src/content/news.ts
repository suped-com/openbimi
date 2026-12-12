export type NewsArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  updated?: string;
  announcementDate: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
  relatedLink: { label: string; href: string };
};

const articles: NewsArticle[] = [
  {
    slug: "sectigo-vmc-department-orders",
    title: "Sectigo fixes organisation names on departmental VMC orders",
    description: "Sectigo Certificate Manager could put a department’s name in place of the organisation’s on a Verified Mark Certificate order. Version 26.12 fixes the error.",
    category: "Certificates",
    published: "2026-12-12",
    announcementDate: "2026-12-12",
    sections: [
      {
        heading: "Which orders were affected",
        paragraphs: [
          "On 12 December 2026, Sectigo released Certificate Manager Enterprise 26.12. The fix, listed as SCM-15347, applies to Verified Mark Certificate (VMC) orders that administrators created under a department.",
          "For a private company, Sectigo checks the name on the request against the company’s legal name. Using a department name there can create a mismatch during validation.",
        ],
      },
      {
        heading: "How to review a pending request",
        paragraphs: [
          "Open Certificates → Mark Certificates and look for entries with verification type “Verified” and status “Requested”. Check the Organization and Department fields separately. If the department appears in place of the company’s legal name, have an administrator correct the request before approval.",
          "Sectigo’s release notes cover order creation. They give no instructions to replace existing certificates or change BIMI DNS records.",
        ],
      },
    ],
    sources: [
      { label: "Sectigo Certificate Manager Enterprise 26.12 fixes", url: "https://docs.sectigo.com/scm/scm-enterprise-release-notes/scm-enterprise-release-notes#resolved-issues-scm-26-12" },
      { label: "Sectigo’s legal identity checks for mark certificates", url: "https://www.sectigo.com/faqs/detail/VMC-and-CMC-Certificates-Validation" },
      { label: "Mark certificate fields and request statuses in Certificate Manager", url: "https://docs.sectigo.com/scm/scm-administrator/understanding-mark-certificates" },
      { label: "Sectigo’s guide to reviewing and editing requests", url: "https://docs.sectigo.com/scm/scm-administrator/managing-mark-certificate-requests" },
    ],
    relatedLink: { label: "Review mark certificate requirements", href: "/guides/mark-certificates" },
  },
  {
    slug: "godaddy-bimi-mark-certificates",
    title: "GoDaddy launches BIMI mark certificates for small businesses",
    description: "GoDaddy’s launch gives small businesses two ways to verify a logo. Its issuer, Starfield, has also clarified which DNS record to use for domain checks.",
    category: "Certificates",
    published: "2026-12-12",
    announcementDate: "2026-12-08",
    sections: [
      {
        heading: "What evidence to gather",
        paragraphs: [
          "On 8 December 2026, GoDaddy announced that small businesses could apply for Common Mark Certificates (CMCs) and Verified Mark Certificates (VMCs). Both require checks on the organisation and its control of the domain.",
          "For a CMC based on prior use, check that the logo appears on a domain you control today and in an Internet Archive snapshot of the same domain from at least 12 months ago. This option is open to businesses without a registered trademark.",
          "For a VMC, prepare proof of a qualifying registered trademark that matches the logo. GoDaddy does not require 12 months of prior use for this option.",
        ],
      },
      {
        heading: "Which DNS record to use",
        paragraphs: [
          "Starfield Technologies, which issues GoDaddy’s mark certificates, clarified its domain checks in a policy effective 11 December. If asked to prove control through a DNS change, publish the value Starfield supplies in a TXT record at the specified name.",
          "The previous policy also listed CAA for this check. Version 2.0 explicitly excludes CAA and CNAME records as proof for this method. The check is separate from publishing your BIMI record.",
        ],
      },
      {
        heading: "What to check with mailbox providers",
        paragraphs: [
          "Before ordering, check whether the mailbox providers you want to reach accept the issuer and certificate type. Each provider chooses which issuers to trust and when to display a logo.",
          "For Gmail, Google requires messages to pass DMARC and the domain’s quarantine or reject policy to cover all mail. Gmail supports both certificate types for logos and reserves its verification checkmark for senders verified with a VMC.",
        ],
      },
    ],
    sources: [
      { label: "GoDaddy’s 8 December launch announcement", url: "https://aboutus.godaddy.net/newsroom/news-releases/press-release-details/2026/GoDaddy-Launches-Verified-Branded-Email-for-Small-Business-Owners-Building-Trust-for-Shoppers/default.aspx" },
      { label: "GoDaddy’s 2 November guide to mark verification", url: "https://www.godaddy.com/resources/news/how-godaddy-issues-mark-certificates-for-bimi" },
      { label: "Starfield mark certificate policy v2.0, section 3.2.2.3.7", url: "https://raw.githubusercontent.com/godaddy/cp-cps/f76f6ede251d80bfe4ac45a056349c272eb73ebb/cpcps/MarkCPCPS.md" },
      { label: "Starfield’s previous policy v1.3, section 3.2.2.3.7", url: "https://raw.githubusercontent.com/godaddy/cp-cps/f76f6ede251d80bfe4ac45a056349c272eb73ebb/cpcps/previous/MarkCPCPS_01_03.md" },
      { label: "BIMI Group guidance on issuer recognition", url: "https://bimigroup.org/vmc-issuers/" },
      { label: "Google’s BIMI requirements for Gmail", url: "https://knowledge.workspace.google.com/admin/security/set-up-bimi" },
    ],
    relatedLink: { label: "Compare VMCs and CMCs", href: "/guides/mark-certificates" },
  },
  {
    slug: "open-xchange-app-suite-bimi-cache-cleanup",
    title: "Open-Xchange adds BIMI cache cleanup to App Suite",
    description: "A November patch and December’s App Suite 8.55 release add nightly cleanup of expired BIMI lookups, helping operators control database growth.",
    category: "Mailbox support",
    published: "2026-12-05",
    announcementDate: "2026-11-17",
    sections: [
      {
        heading: "Which releases include the fix",
        paragraphs: [
          "Open-Xchange’s 17 November 2026 release notes describe a fix for BIMI lookup tables that kept growing as expired entries accumulated. The 18 November public patch shipped the fix in App Suite UI versions 8.52.10, 8.53.9 and 8.54.6. The 2 December App Suite 8.55 release shipped it in UI version 8.55.3.",
          "A scheduled Kubernetes job now removes expired entries nightly. Operators who have enabled BIMI should check the Helm settings bimiCleanup.enabled and bimiCleanup.schedule and confirm that the job runs after upgrading.",
        ],
      },
      {
        heading: "What senders should check",
        paragraphs: [
          "App Suite operators enable BIMI for their own deployments. If you are testing a logo, use a mailbox where the feature is enabled and verify that the test message passes DMARC. App Suite can show the logo in the message list and the open message, subject to the deployment’s settings and lookup result.",
          "The cleanup removes entries after they expire. Open-Xchange documents a 30-day expiry for cached lookups that found no logo, so a newly published BIMI record can still take time to appear.",
        ],
      },
    ],
    sources: [
      { label: "Open-Xchange shipment history for November and December", url: "https://wiki.open-xchange.com/wiki/index.php?title=AppSuite:Versioning_and_Numbering#2026" },
      { label: "App Suite UI 8.52.10 changelog", url: "https://documentation.open-xchange.com/appsuite/releases/8.52/changelogs/ui.html#_8-52-10-2026-11-17" },
      { label: "App Suite UI 8.53.9 changelog", url: "https://documentation.open-xchange.com/appsuite/releases/8.53/changelogs/ui.html#_8-53-9-2026-11-17" },
      { label: "App Suite UI 8.54.6 changelog", url: "https://documentation.open-xchange.com/appsuite/releases/8.54/changelogs/ui.html#_8-54-6-2026-11-17" },
      { label: "App Suite UI 8.55.2 changelog", url: "https://documentation.open-xchange.com/appsuite/releases/8.55/changelogs/ui.html#_8-55-2-2026-11-17" },
      { label: "Open-Xchange BIMI deployment guide", url: "https://documentation.open-xchange.com/ui/8.55.2/configuration/bimi.html" },
    ],
    relatedLink: { label: "Review your BIMI setup", href: "/guides/bimi-setup" },
  },
  {
    slug: "digicert-mark-certificate-domain-validation",
    title: "DigiCert tightens domain validation for BIMI mark certificates",
    description: "DigiCert will enforce account validation settings on mark certificate API orders from 12 November and require more remote checks from 1 December.",
    category: "Certificates",
    published: "2026-11-07",
    announcementDate: "2026-11-03",
    sections: [
      {
        heading: "API order rules from 12 November",
        paragraphs: [
          "DigiCert’s 3 November CertCentral changelog revision describes a change scheduled for 12 November 2026, no earlier than 14:00 UTC. CertCentral will apply the account’s list of allowed domain control validation (DCV) methods to Services API requests as well as the web interface.",
          "The Verified Mark Certificate (VMC) and Common Mark Certificate (CMC) order endpoints both accept the optional dcv_method parameter. If an integration sends a method that the account has disabled, the order request will return an invalid_value error.",
          "Compare the method your integration sends with the DCV methods enabled under Settings → Preferences → Advanced Settings in CertCentral. If the requested method is disabled, update the integration to use an allowed method or have your account administrator approve and enable the method you need. If your requests omit dcv_method, check the account’s default method.",
        ],
      },
      {
        heading: "More network checks from 1 December",
        paragraphs: [
          "DigiCert’s September notice also set out a staged expansion of its domain-control checks, including for VMCs and CMCs. The transition began on 19 October 2026. DigiCert can use up to six remote network checks during the transition and can temporarily return to four.",
          "From 1 December 2026, DigiCert plans to use six remote checks across at least two Regional Internet Registry regions. Four of the six must confirm its primary result. If too few checks agree, domain validation fails and DigiCert cannot issue the certificate.",
          "If your DNS or HTTP validation uses IP allowlists, geographic restrictions or rate limits, review DigiCert’s published guidance before the next order or renewal. Check that DigiCert’s validation agents can reach the relevant records or files and receive consistent responses.",
        ],
      },
    ],
    sources: [
      { label: "DigiCert’s changelog for the 12 November API change", url: "https://docs.digicert.com/en/whats-new/change-log/certcentral-change-log.html#certcentral-services-api--dcv-method-settings-now-apply-to-api-requests-619426" },
      { label: "DigiCert’s VMC order endpoint", url: "https://dev.digicert.com/certcentral-apis/services-api/orders/order-verified-mark-certificate-vmc.html" },
      { label: "DigiCert’s CMC order endpoint", url: "https://dev.digicert.com/certcentral-apis/services-api/orders/order-common-mark-certificate-cmc.html" },
      { label: "DigiCert’s 19 October transition to more network checks", url: "https://docs.digicert.com/en/whats-new/change-log/certcentral-change-log.html#october-19--2026" },
      { label: "DigiCert’s 1 December enforcement notice", url: "https://docs.digicert.com/en/whats-new/change-log/certcentral-change-log.html#december-1--2026" },
      { label: "DigiCert’s guide to domain validation from multiple networks", url: "https://knowledge.digicert.com/solution/using-mpic-to-verify-domain-control" },
    ],
    relatedLink: { label: "Understand BIMI mark certificates", href: "/guides/mark-certificates" },
  },
  {
    slug: "bimi-group-local-part-selector-guidance",
    title: "BIMI Group explains sender-specific logos with the lps tag",
    description: "July guidance explains how DNS can select different BIMI logos for addresses on one domain, with support depending on the receiving provider.",
    category: "Standards",
    published: "2026-09-14",
    announcementDate: "2026-07-23",
    sections: [
      {
        heading: "What the guidance covers",
        paragraphs: [
          "On 23 July 2026, the BIMI Group published guidance on the lps (Local-part as Selector) tag. It describes selecting a logo from the sender address through DNS, without adding a BIMI-Selector header to outgoing messages.",
          "This can help organisations that want separate branding for marketing and support addresses on the same domain, or want to limit logo display to selected addresses.",
        ],
      },
      {
        heading: "What to check before using it",
        paragraphs: [
          "Receiver support is still developing. A provider that does not implement lps ignores it and evaluates the standard BIMI record, so the default record still matters.",
          "Before changing production DNS, verify support with your target mailbox providers and test the intended sender addresses. The guidance explains an existing mechanism; it does not announce universal inbox support or a new requirement for senders.",
        ],
      },
    ],
    sources: [{ label: "BIMI Group: Local-part as Selector guidance, 23 July 2026", url: "https://bimigroup.org/how-the-bimi-lps-tag-lets-you-display-different-logos/" }],
    relatedLink: { label: "Check supported inboxes", href: "/supported-inboxes" },
  },
  {
    slug: "bimi-group-logo-change-certificate-guidance",
    title: "BIMI Group outlines certificate steps for a logo change",
    description: "March guidance explains why a BIMI rebrand needs coordinated changes to the logo, mark certificate, and DNS record.",
    category: "Certificates",
    published: "2026-09-14",
    announcementDate: "2026-03-03",
    sections: [
      {
        heading: "Why the update matters",
        paragraphs: [
          "The BIMI Group published logo-change guidance on 3 March 2026. For deployments using a VMC or CMC, replacing the hosted SVG alone is insufficient: the mark certificate is tied to the specific logo.",
          "Teams planning a rebrand should include their certificate authority in the rollout. The updated artwork and supporting evidence need to be assessed before the replacement certificate is issued.",
        ],
      },
      {
        heading: "Plan the change together",
        paragraphs: [
          "Prepare and validate the new SVG, arrange the matching certificate, and make both files publicly accessible before updating the BIMI record. Keep the existing configuration working while the replacement is prepared.",
          "After the DNS change, check that the record and files resolve correctly, then test with the mailbox providers your audience uses. Cached logos and provider policies can affect display. This is maintenance guidance for a rebrand, not a new certificate deadline.",
        ],
      },
    ],
    sources: [{ label: "BIMI Group: Logo update guidance, 3 March 2026", url: "https://bimigroup.org/how-to-update-your-bimi-logo/" }],
    relatedLink: { label: "Validate your BIMI logo", href: "/tools/logo" },
  },
];

export const news = [...articles].sort((a, b) => b.published.localeCompare(a.published) || b.announcementDate.localeCompare(a.announcementDate) || a.slug.localeCompare(b.slug));

export function getNewsArticle(slug: string) {
  return news.find((article) => article.slug === slug);
}

export function formatNewsDate(date: string) {
  return new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

export function newsReadTime(article: NewsArticle) {
  const words = article.sections.flatMap((section) => [section.heading, ...section.paragraphs]).join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}
