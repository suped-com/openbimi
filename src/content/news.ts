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
    slug: "wino-mail-bimi-sender-pictures",
    title: "Wino Mail adds BIMI logos to sender pictures",
    description: "Wino Mail 2.2.20 can show a brand logo next to a message. Senders who use several logos should check which one their default BIMI record points to.",
    category: "Mailbox support",
    published: "2026-12-19",
    announcementDate: "2026-12-17",
    sections: [
      {
        heading: "Which logo Wino looks for",
        paragraphs: [
          "Wino Mail released version 2.2.20 on 17 December 2026. The app can now use a BIMI logo as the sender picture. The same message may look different in your mailbox provider’s webmail.",
          "Wino checks the default BIMI record for the domain in the From address. For mail from offers.example.com, it looks up default._bimi.offers.example.com. If there’s no record there, it tries default._bimi.example.com.",
          "Even if you use a different selector for a campaign, check the l= tag in the default record. Wino follows that HTTPS link and looks for a square SVG Tiny PS logo no larger than 32 KiB.",
        ],
      },
      {
        heading: "How to test a message",
        paragraphs: [
          "In Wino, check that sender pictures are on under Settings → Mail → Message List. Send a test from the address you use for the campaign. Wino checks that the domain applies a quarantine or reject policy to all mail and that the message passes DMARC.",
          "Wino normally caches domain results for a day, even when it finds no logo. If you just changed the record or artwork, allow time for a fresh lookup before changing it again.",
        ],
      },
    ],
    sources: [
      { label: "Wino Mail 2.2.20 release notes", url: "https://github.com/bkaankose/Wino-Mail/releases/tag/v2.2.20.0" },
      { label: "Wino’s message list settings", url: "https://www.winomail.app/docs/mail-settings" },
      { label: "Wino 2.2.20 domain lookups, message checks and caching", url: "https://github.com/bkaankose/Wino-Mail/blob/v2.2.20.0/src/Wino.Services/BrandIndicators/BrandIndicatorService.cs" },
      { label: "Wino’s checks for DMARC policy and the BIMI logo URL", url: "https://github.com/bkaankose/Wino-Mail/blob/v2.2.20.0/src/Wino.Services/BrandIndicators/BimiDnsRecords.cs#L108-L141" },
      { label: "Wino’s SVG size and format checks", url: "https://github.com/bkaankose/Wino-Mail/blob/v2.2.20.0/src/Wino.Services/BrandIndicators/BimiSvgProfile.cs#L9-L52" },
    ],
    relatedLink: { label: "Check your domain’s BIMI record", href: "/check" },
  },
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
    description: "The BIMI Group now lists GoDaddy in its issuer directory. Before buying a CMC or VMC, check whether your target mailbox providers accept the listed root certificate.",
    category: "Certificates",
    published: "2026-12-12",
    updated: "2026-12-19",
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
        heading: "How to check the issuer",
        paragraphs: [
          "The BIMI Group’s issuer directory, updated on 17 December, now lists GoDaddy. Google directs applicants to this directory in its Gmail setup guide. The entry links to GoDaddy’s mark certificate policy and the root certificate named “GoDaddy Verified Mark Root CA - VMCR1”.",
          "Before ordering, ask the mailbox providers you want to reach whether they accept your chosen certificate type under that root. Each provider decides which issuers to trust and when to display a logo.",
          "For Gmail, Google requires messages to pass DMARC and the domain’s quarantine or reject policy to cover all mail. Gmail supports both certificate types for logos and reserves its verification checkmark for senders verified with a VMC.",
        ],
      },
    ],
    sources: [
      { label: "GoDaddy’s 8 December launch announcement", url: "https://aboutus.godaddy.net/newsroom/news-releases/press-release-details/2026/GoDaddy-Launches-Verified-Branded-Email-for-Small-Business-Owners-Building-Trust-for-Shoppers/default.aspx" },
      { label: "GoDaddy’s 2 November guide to mark verification", url: "https://www.godaddy.com/resources/news/how-godaddy-issues-mark-certificates-for-bimi" },
      { label: "Starfield mark certificate policy v2.0, section 3.2.2.3.7", url: "https://raw.githubusercontent.com/godaddy/cp-cps/f76f6ede251d80bfe4ac45a056349c272eb73ebb/cpcps/MarkCPCPS.md" },
      { label: "Starfield’s previous policy v1.3, section 3.2.2.3.7", url: "https://raw.githubusercontent.com/godaddy/cp-cps/f76f6ede251d80bfe4ac45a056349c272eb73ebb/cpcps/previous/MarkCPCPS_01_03.md" },
      { label: "BIMI Group issuer directory and guidance on recognition", url: "https://bimigroup.org/vmc-issuers/" },
      { label: "GoDaddy’s verified mark certificate chain", url: "https://certs.godaddy.com/repository" },
      { label: "Google’s BIMI requirements for Gmail", url: "https://knowledge.workspace.google.com/admin/security/set-up-bimi" },
    ],
    relatedLink: { label: "Compare VMCs and CMCs", href: "/guides/mark-certificates" },
  },
  {
    slug: "open-xchange-app-suite-bimi-cache-cleanup",
    title: "Open-Xchange adds BIMI cache cleanup to App Suite",
    description: "App Suite operators can get nightly cleanup of expired BIMI lookups on the 8.47 long-term support branch. The November patch included the fix in UI 8.47.10.",
    category: "Mailbox support",
    published: "2026-12-05",
    updated: "2026-12-19",
    announcementDate: "2026-11-17",
    sections: [
      {
        heading: "Which releases include the fix",
        paragraphs: [
          "Open-Xchange’s 17 November 2026 release notes describe a fix for BIMI lookup tables that kept growing as expired entries accumulated. Operators on App Suite 8.47 LTS received the fix in the 18 November public patch, which paired Helm chart 8.47.737 with UI version 8.47.10.",
          "The same patch shipped the fix in App Suite UI versions 8.52.10, 8.53.9 and 8.54.6. The 2 December App Suite 8.55 release included it in UI version 8.55.3.",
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
      { label: "App Suite 8.47 LTS changelog for UI 8.47.10", url: "https://documentation.open-xchange.com/appsuite/releases/lts/8.47/changelogs/ui.html#_8-47-10-2026-11-17" },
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
    description: "DigiCert has closed two email validation methods to first-time users. Check where CertCentral will send approval requests for your next VMC or CMC.",
    category: "Certificates",
    published: "2026-11-07",
    updated: "2026-12-19",
    announcementDate: "2026-11-03",
    sections: [
      {
        heading: "Who can still use a DNS contact",
        paragraphs: [
          "From 17 December 2026, DigiCert limits two domain control validation (DCV) methods to CertCentral accounts that already used them. Both send approval emails to contacts listed in DNS, one via TXT records and the other via CAA records. Existing users can continue until DigiCert ends support or March 2028, whichever comes first.",
          "For Verified Mark Certificate (VMC) and Common Mark Certificate (CMC) orders, DigiCert lists contacts published in TXT records as possible recipients. If your API request sets dcv_emails, DigiCert sends only to the addresses you specify. Check that your account can use those addresses and that someone monitors them.",
          "If the contact is unavailable, check whether your account allows a standard address such as admin@example.com. Another option is to publish a random value from DigiCert in a DNS TXT record. That method proves control directly and does not rely on an email address in DNS.",
        ],
      },
      {
        heading: "Which methods the API accepts",
        paragraphs: [
          "DigiCert’s 3 November changelog revision set 12 November as the date for applying CertCentral’s list of allowed validation methods to Services API requests. VMC and CMC orders that specify a disabled method in dcv_method return an invalid_value error.",
          "Compare the method your integration sends with the options under Settings → Preferences → Advanced Settings in CertCentral. If your requests omit dcv_method, check the account’s default method.",
        ],
      },
      {
        heading: "Network checks from 1 December",
        paragraphs: [
          "DigiCert’s transition to more remote checks began on 19 October. Its schedule called for six checks across at least two Regional Internet Registry regions from 1 December. At least four of the six must confirm the primary result for validation to succeed.",
          "If your DNS or HTTP validation uses IP allowlists, geographic restrictions or rate limits, review DigiCert’s published guidance before the next order or renewal. Check that DigiCert’s validation agents can reach the relevant records or files and receive consistent responses.",
        ],
      },
    ],
    sources: [
      { label: "DigiCert’s 17 December restriction on validation emails to DNS contacts", url: "https://docs.digicert.com/en/whats-new/change-log/certcentral-change-log.html#december-17--2026" },
      { label: "Email recipients and DNS validation options for VMC and CMC orders", url: "https://dev.digicert.com/certcentral-apis/services-api/workflows/verified-mark-certificate-or-common-mark-certificate-lifecycle.html#dcv-method" },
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
