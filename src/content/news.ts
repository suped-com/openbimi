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
    slug: "alps-webmail-bimi-svg-checks",
    title: "ALPS webmail tightens checks on BIMI logo files",
    description: "ALPS 1.5.4 checks the entire SVG before showing a sender logo, even when the file comes from its cache. Incomplete or oversized files fail the check.",
    category: "Mailbox support",
    published: "2026-12-26",
    announcementDate: "2026-12-26",
    sections: [
      {
        heading: "Which files ALPS accepts",
        paragraphs: [
          "On 26 December 2026, ALPS changed how its webmail software handles BIMI logos. Version 1.5.3 read up to 1 MiB of each file. Version 1.5.4 checks whether the file exceeds that limit and rejects it if it does.",
          "ALPS also checks that the file contains a complete, static SVG. It rejects animation and external references. A reference to a gradient defined inside the same file can still work.",
        ],
      },
      {
        heading: "What to check after an upgrade",
        paragraphs: [
          "If a logo disappears, download the file at the HTTPS address in your BIMI record’s l= tag. Check that the download is complete and that the artwork uses only resources inside the file. Other mail apps may set a smaller size limit.",
          "ALPS now stores logos in a private cache. On Unix, the service account must own the cache directory and have exclusive access to it. Operators upgrading from 1.5.3 or earlier should upgrade all cluster nodes together and warn users that they’ll need to sign in again and relink accounts.",
        ],
      },
    ],
    sources: [
      { label: "ALPS 1.5.4 release and upgrade notes", url: "https://github.com/migadu/alps/releases/tag/v1.5.4" },
      { label: "How ALPS 1.5.3 limited logo downloads", url: "https://github.com/migadu/alps/blob/v1.5.3/plugins/base/bimi.go#L207-L220" },
      { label: "ALPS checks for downloaded and cached SVGs", url: "https://github.com/migadu/alps/pull/1461" },
      { label: "ALPS logo size and cache permissions", url: "https://github.com/migadu/alps/pull/1458" },
      { label: "ALPS 1.5.4 lookup and download checks", url: "https://github.com/migadu/alps/blob/v1.5.4/plugins/base/bimi.go#L320-L381" },
    ],
    relatedLink: { label: "Validate your SVG file", href: "/tools/svg-validator" },
  },
  {
    slug: "bulwark-webmail-bimi-lookup-fix",
    title: "Bulwark fixes BIMI lookups that could stall webmail",
    description: "Checking a sender’s logo could stop Bulwark Webmail from responding, even for people trying to sign in. The right update depends on your Stalwart version.",
    category: "Mailbox support",
    published: "2026-12-26",
    announcementDate: "2026-12-23",
    sections: [
      {
        heading: "Which servers are affected",
        paragraphs: [
          "On 23 December 2026, Bulwark reported that checking a sender’s mark certificate or waiting for a DNS response could interrupt service for everyone on a webmail server. Bulwark says the issue affected availability and did not expose or alter messages.",
          "The affected versions are 1.19.1 through 1.22.2 and 1.23.0 through 1.25.0 with the default settings. Servers with “No third-party traffic” enabled skip sender logo lookups and avoid this issue.",
        ],
      },
      {
        heading: "Choose the update for your mail server",
        paragraphs: [
          "For Stalwart 1.0.3 or later, use the current Bulwark release. Bulwark 1.25.1 introduced the fix on 23 December. It limits the work involved in checking each certificate and keeps slow DNS lookups for logos from delaying sign-ins.",
          "For Stalwart 0.16.6 or later in the 0.16 series, or 1.0.0 through 1.0.2, use the latest Bulwark 1.22 release. Bulwark brought the fix to that branch in 1.22.3 on 25 December.",
          "Docker users can update the Bulwark image for their branch. If you run Bulwark on your own copy of Node.js, update that runtime as well.",
        ],
      },
    ],
    sources: [
      { label: "Bulwark’s advisory on BIMI lookups and server availability", url: "https://github.com/bulwarkmail/webmail/security/advisories/GHSA-8wj9-vc47-pc82" },
      { label: "Bulwark 1.25.1 release notes", url: "https://github.com/bulwarkmail/webmail/releases/tag/1.25.1" },
      { label: "Bulwark 1.22.3 release notes and Stalwart compatibility", url: "https://github.com/bulwarkmail/webmail/releases/tag/1.22.3" },
    ],
    relatedLink: { label: "Review how BIMI mark certificates work", href: "/guides/mark-certificates" },
  },
  {
    slug: "sectigo-globalsign-bimi-certificate-transparency",
    title: "Sectigo and GlobalSign clarify when BIMI logos enter public logs",
    description: "A new logo can become public before you receive its mark certificate. If you’re planning a rebrand, check the timing with your issuer before placing the order.",
    category: "Certificates",
    published: "2026-12-26",
    announcementDate: "2026-12-21",
    sections: [
      {
        heading: "What the issuers clarified",
        paragraphs: [
          "Sectigo’s mark certificate policy, revised and effective on 21 December 2026, spells out what happens before it issues a Verified Mark Certificate (VMC) or Common Mark Certificate (CMC). Sectigo submits a preliminary version of the certificate to at least one public Certificate Transparency log.",
          "GlobalSign clarified the same timing on 11 December. Its previous policy described logging within 24 hours of issuance. Version 1.2 explicitly places that step before issuance for publicly trusted mark certificates.",
          "The BIMI Group’s June requirements already specified this sequence. The December revisions clarify the issuers’ policies without setting a new deadline for senders.",
        ],
      },
      {
        heading: "How to plan a confidential launch",
        paragraphs: [
          "The public log entry includes the logo and the certificate’s subject details. Sectigo’s policy lists the organisation’s name and street address among the required fields.",
          "Check the artwork and address before applying. If the logo is under embargo, agree with your issuer on when it can submit the certificate to a log. Waiting until launch day to change your BIMI record won’t keep the artwork out of public logs.",
        ],
      },
    ],
    sources: [
      { label: "Sectigo mark certificate policy v1.0.3, section 4.3.1 and Appendix A", url: "https://www.sectigo.com/uploads/legal/BIMI/Sectigo_Mark_Certificates_CP-CPS_-_v1.0.3.pdf#page=40" },
      { label: "Sectigo’s required subject fields, section 7.1.4.2.2", url: "https://www.sectigo.com/uploads/legal/BIMI/Sectigo_Mark_Certificates_CP-CPS_-_v1.0.3.pdf#page=73" },
      { label: "GlobalSign policy v1.2, section 4.3.1", url: "https://www.globalsign.com/en/repository/GlobalSign-Generic-CPCPS-v1.2.pdf#page=67" },
      { label: "GlobalSign’s earlier wording in v1.1, section 4.3.1", url: "https://www.globalsign.com/en/repository/GlobalSign-Generic-CPCPS-v1.1.pdf#page=67" },
      { label: "BIMI Group mark certificate requirements v1.8, section 4.3.1", url: "https://bimigroup.org/resources/VMC_Requirements_latest.pdf#page=70" },
    ],
    relatedLink: { label: "Compare VMCs and CMCs", href: "/guides/mark-certificates" },
  },
  {
    slug: "bareed-dreamail-bimi-sender-pictures",
    title: "Bareed and DreaMail add BIMI sender pictures",
    description: "Bareed uses the artwork inside a verified mark certificate. DreaMail follows the logo link in DNS without validating the certificate.",
    category: "Mailbox support",
    published: "2026-12-26",
    announcementDate: "2026-12-20",
    sections: [
      {
        heading: "Which copy of the logo each app uses",
        paragraphs: [
          "On 20 December 2026, Bareed 0.6.50 added BIMI logos as contact pictures. This followed the 16 December release of 0.6.39, which introduced verified logos in the message list and reading pane.",
          "Bareed 0.6.50 follows the a= link in the BIMI record, checks the mark certificate and uses the SVG inside it. A photo from your contacts or company directory takes priority.",
          "DreaMail for Mac added sender logos in version 0.10.0 on 11 December. It checks that the message passed DMARC under an enforcing policy and looks for HTTPS links in both a= and l=. It downloads the SVG from l= without fetching or validating the certificate.",
        ],
      },
      {
        heading: "How to test a rebrand",
        paragraphs: [
          "If the apps show different artwork, compare the file at l= with the logo in the certificate at a=. Test with a sender who has no saved contact photo. A logo in DreaMail alone can’t confirm that the new certificate is valid.",
          "DreaMail requests the SVG directly from your Mac, which can reveal your IP address to the logo host. To prevent those requests, turn off “Show sender logos” under Settings → Appearance.",
        ],
      },
    ],
    sources: [
      { label: "Bareed 0.6.50 contact pictures", url: "https://github.com/Hamza-Labs-Core/Bareed/releases/tag/v0.6.50" },
      { label: "Bareed 0.6.39 verified logos", url: "https://github.com/Hamza-Labs-Core/Bareed/releases/tag/v0.6.39" },
      { label: "How Bareed 0.6.50 checks the certificate and selects the artwork", url: "https://github.com/Hamza-Labs-Core/Bareed/blob/v0.6.50/src/bimi.rs#L3401-L3503" },
      { label: "DreaMail 0.10.0 release notes", url: "https://github.com/dreamail-app/dreamail/releases/tag/v0.10.0" },
      { label: "DreaMail’s sender logo checks and privacy settings", url: "https://github.com/dreamail-app/dreamail/blob/v0.10.0/SECURITY.md#sender-logos-bimi" },
      { label: "How DreaMail 0.10.0 reads the two HTTPS links", url: "https://github.com/dreamail-app/dreamail/blob/v0.10.0/Sources/DreaMail/Contacts/SenderLogos.swift#L44-L52" },
    ],
    relatedLink: { label: "Check your BIMI record", href: "/check" },
  },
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
