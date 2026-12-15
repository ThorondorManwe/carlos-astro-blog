import type { Locale } from "../i18n/utils";

export const CONTACT_EMAIL = "charlesleimaginant@gmail.com";

export type PackageId =
  | "essential"
  | "professional"
  | "advanced"
  | "custom"
  | "not-sure";

export interface AudienceCard {
  code: string;
  title: string;
  description: string;
}

export interface ValuePillar {
  symbol: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PricingPackage {
  id: Exclude<PackageId, "custom" | "not-sure">;
  tierLabel: string;
  name: string;
  startingPrice: string;
  delivery: string;
  summary: string;
  featured?: boolean;
  featuredBadge?: string;
  highlights: { label: string; value: string }[];
  inclusions: string[];
  ctaLabel: string;
}

export interface ExtraAddon {
  title: string;
  scope: string;
  price: string;
  time: string;
  tier: "primary" | "optional";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FormOption {
  value: string;
  label: string;
}

export interface MigrationFormLabels {
  sectionHeading: string;
  sectionIntro: string;
  securityBannerTitle: string;
  securityBannerBody: string;
  fieldsetContact: string;
  fieldsetScope: string;
  fieldsetTechnical: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  webflowUrlLabel: string;
  webflowUrlPlaceholder: string;
  webflowUrlHelp: string;
  sizeEstimateLabel: string;
  sizeEstimatePlaceholder: string;
  sizeEstimateNotSureBtn: string;
  sizeEstimateNotSureValue: string;
  packageLabel: string;
  packageOptions: FormOption[];
  hostingLabel: string;
  hostingOptions: FormOption[];
  wpInstalledLabel: string;
  wpInstalledOptions: FormOption[];
  designLabel: string;
  designOptions: FormOption[];
  customFeaturesLabel: string;
  customFeaturesPlaceholder: string;
  seoLabel: string;
  seoOptions: FormOption[];
  dnsLabel: string;
  dnsOptions: FormOption[];
  accessLabel: string;
  accessOptions: FormOption[];
  additionalLabel: string;
  additionalPlaceholder: string;
  selectPlaceholder: string;
  requiredMark: string;
  optionalTag: string;
  dataNotice: string;
  submitLabel: string;
  resetLabel: string;
  errorSummary: string;
  errorRequired: string;
  errorEmail: string;
  errorUrl: string;
  previewBadge: string;
  previewTitle: string;
  previewBody: string;
  copyBriefLabel: string;
  copiedBriefLabel: string;
  mailtoLabel: string;
  mailtoSubjectPrefix: string;
  briefHeading: string;
  notProvided: string;
}

export interface WebflowMigrationContent {
  meta: {
    pageTitle: string;
    description: string;
    backToServices: string;
    serviceSchemaName: string;
    serviceSchemaType: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    headline: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    trustChips: string[];
  };
  audience: {
    heading: string;
    intro: string;
    items: AudienceCard[];
  };
  scope: {
    heading: string;
    intro: string;
    includedTitle: string;
    includedTag: string;
    includedItems: string[];
    boundariesTitle: string;
    boundariesTag: string;
    boundariesItems: string[];
  };
  whyMe: {
    heading: string;
    intro: string;
    pillars: ValuePillar[];
  };
  caseStudy: {
    heading: string;
    intro: string;
    projectLabel: string;
    projectTitle: string;
    clientLine: string;
    periodLabel: string;
    periodValue: string;
    industryLabel: string;
    industryValue: string;
    liveLinkLabel: string;
    portfolioLinkLabel: string;
    previewAlt: string;
    liveUrl: string;
    narrative: string;
    approachTitle: string;
    approachPoints: string[];
    schemaTitle: string;
    schemaNote: string;
    schemaFields: string[];
    skillsTitle: string;
    skills: string[];
    diagramTitle: string;
    diagramAriaLabel: string;
    diagramSteps: {
      code: string;
      title: string;
      detail: string;
    }[];
    scopeDisclaimer: string;
  };
  process: {
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  pricing: {
    heading: string;
    intro: string;
    startingLabel: string;
    deliveryLabel: string;
    includedHeading: string;
    packages: PricingPackage[];
    enterprise: {
      badge: string;
      title: string;
      priceRange: string;
      description: string;
      physiosNote: string;
      ctaLabel: string;
    };
    qualifiersNote: string;
    extrasHeading: string;
    extrasIntro: string;
    extrasColumns: {
      extra: string;
      scope: string;
      price: string;
      time: string;
    };
    extrasPrimaryLabel: string;
    extrasOptionalLabel: string;
    extras: ExtraAddon[];
    extrasDisclaimer: string;
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  form: MigrationFormLabels;
  onboarding: {
    toggleLabel: string;
    intro: string;
    items: string[];
    closingNote: string;
  };
  internalLinks: {
    heading: string;
    servicesLabel: string;
    portfolioLabel: string;
    contactLabel: string;
  };
}

export const webflowMigrationData: Record<Locale, WebflowMigrationContent> = {
  en: {
    meta: {
      pageTitle: "Webflow to WordPress Migration",
      description:
        "Move from Webflow to WordPress with professional CMS migration, responsive design, custom fields, content transfers and SEO redirects. Request a quote.",
      backToServices: "<-- _back_to_services",
      serviceSchemaName: "Webflow to WordPress Migration",
      serviceSchemaType: "CMS and Website Migration",
    },
    hero: {
      eyebrow: "// SERVICE // WEBFLOW -> WORDPRESS",
      h1: "Webflow to WordPress Migration Services",
      headline:
        "Move from Webflow to WordPress without leaving your content behind.",
      supportingCopy:
        "Move your pages, CMS collections, articles, images and editorial structure to a flexible WordPress platform. Get a migration plan tailored to your existing design, content model and technical SEO requirements.",
      primaryCta: "{ request a migration quote }",
      secondaryCta: "{ view physios case study }",
      trustChips: [
        "WordPress + ACF Architecture",
        "Structured CSV & Media Transfer",
        "URL Mapping & 301 Redirects",
        "Full-Stack Engineering Support",
      ],
    },
    audience: {
      heading: "who_its_for",
      intro:
        "...Built for teams and publishers who need full ownership of their content model, database and publishing workflow.",
      items: [
        {
          code: "01",
          title: "Businesses & Marketing Teams",
          description:
            "Organizations moving away from platform lock-in toward a self-hosted, maintainable WordPress stack.",
        },
        {
          code: "02",
          title: "Blogs & Editorial Sites",
          description:
            "Content-focused creators migrating articles, categories, rich formatting, images and metadata cleanly.",
        },
        {
          code: "03",
          title: "Digital Magazines & Academic Publishers",
          description:
            "Publishing platforms with structured editorial fields, multiple authors and long-lived archives.",
        },
        {
          code: "04",
          title: "Content-Heavy Portals",
          description:
            "Multi-collection platforms requiring relational content models, custom fields and clean taxonomy design.",
        },
        {
          code: "05",
          title: "Professional Portfolios",
          description:
            "Studios, consultants and independent professionals transitioning static pages and project collections.",
        },
      ],
    },
    scope: {
      heading: "scope",
      intro:
        "...Clear deliverables and transparent commercial boundaries before work begins—inclusions depend on the selected package and agreed written scope.",
      includedTitle: "What can be migrated",
      includedTag: "// CAPABILITIES",
      includedItems: [
        "Responsive design recreation aligned with your agreed layout and typography",
        "Static pages and CMS collections transferred into structured WordPress content",
        "CSV processing, field mapping and data transformation for clean database imports",
        "Custom CMS architecture using native WordPress posts, custom post types where appropriate, and Advanced Custom Fields (ACF)",
        "Multiple-author support, content relationships and custom editorial metadata",
        "Image, multimedia and rich HTML content transfer within agreed scope",
        "URL mapping, SEO metadata transfer and 301 redirect implementation",
        "Backup, staging setup, QA testing, DNS coordination and production deployment within scope",
        "Evaluation of custom PHP scripts and integrations when standard migration tools are insufficient",
      ],
      boundariesTitle: "Commercial boundaries & exclusions",
      boundariesTag: "// TRANSPARENT TERMS",
      boundariesItems: [
        "All delivery timelines are estimates that start after access, scope and required assets are confirmed",
        "Hosting, domains, paid themes, premium plugin licenses and third-party services are purchased separately by the client",
        "No unlimited content migration, unlimited revisions or unlimited support—limits are defined in writing upfront",
        "Redesigns, e-commerce migrations, multilingual setups, Webflow-specific animations and advanced integrations require assessment and may be quoted separately",
        "Static page counts and CMS entry counts are distinct; templates, collections and relationships are counted and agreed before starting",
        "No expedited delivery is offered by default, as migrations are delivered with focused engineering review alongside a full-time development role",
        "Technical SEO best practices are followed, without guaranteeing unchanged search rankings, zero downtime or a specific speed score",
      ],
    },
    whyMe: {
      heading: "why_work_with_me",
      intro:
        "...A structured engineering transition rather than a basic visual copy-and-paste.",
      pillars: [
        {
          symbol: "{/}",
          title: "full-stack & database experience",
          description:
            "...Professional full-stack software development and WordPress implementation background—able to solve CSV, SQL, PHP and data-transformation challenges beyond standard page builders;",
        },
        {
          symbol: "{!}",
          title: "clean wordpress cms modeling",
          description:
            "...Thoughtful decisions between native WordPress posts, custom post types and ACF so your editorial team gets a dashboard that stays fast and easy to maintain;",
        },
        {
          symbol: "{#}",
          title: "technical seo continuity",
          description:
            "...Structured URL inventories, metadata transfer and 301 redirect planning designed to preserve legacy links and avoid broken editorial archives;",
        },
        {
          symbol: "{%}",
          title: "staging-first, transparent delivery",
          description:
            "...Written scope, separate staging review and direct communication with the developer doing the work—keeping your source project safe until acceptance checks pass;",
        },
      ],
    },
    caseStudy: {
      heading: "physios_case",
      intro:
        "...Real-world example of a structured digital publishing migration from Webflow to WordPress.",
      projectLabel: "CASE_STUDY // PUBLISHING_PLATFORM",
      projectTitle: "Physios – Webflow to WordPress Migration",
      clientLine:
        "Revista Physios — Mexican scientific and academic digital magazine",
      periodLabel: "STARTED",
      periodValue: "January 2026",
      industryLabel: "INDUSTRY",
      industryValue: "Digital publishing, education, science, media",
      liveLinkLabel: "{visit_physios.mx ↗}",
      portfolioLinkLabel: "{read_portfolio_case_study}",
      previewAlt: "Revista Physios digital magazine homepage on WordPress",
      liveUrl: "https://physios.mx/",
      narrative:
        "Physios is a Mexican scientific and academic digital magazine. The migration project focused on transferring its Webflow publishing structure to WordPress, including articles, authors, categories, rich content and editorial metadata. The work required structured CMS mapping, support for multiple authors, image handling and planning for legacy URL redirects. The goal was a maintainable publishing platform that preserves the editorial structure while allowing future development.",
      approachTitle: "// TECHNICAL APPROACH",
      approachPoints: [
        "Used native WordPress posts extended with Advanced Custom Fields (ACF) rather than unnecessarily splitting every content piece into isolated custom post types.",
        "Modeled multiple-author support per article alongside categories, reading time, editorial flags and academic references.",
        "Handled CSV field mapping, rich HTML article rendering and image transfers to keep editorial content structured.",
        "Mapped legacy article URLs for redirects and planned DNS transition steps for production cutover.",
      ],
      schemaTitle: "// DOCUMENTED EDITORIAL CSV FIELDS MAPPED",
      schemaNote:
        "Sample fields from the original article export showing structured editorial metadata—not just static page layout:",
      schemaFields: [
        "Titulo",
        "Slug",
        "Autor / Autores",
        "Categoría",
        "Minutos de lectura",
        "Fecha de publicación",
        "Es Exclusivo / Recomendado / Editorial",
        "Cuerpo (Rich HTML)",
        "Sumario",
        "Imagen principal & miniatura",
        "Referencias",
        "Legacy URL matching",
      ],
      skillsTitle: "// STACK & DISCIPLINES",
      skills: [
        "Webflow",
        "WordPress",
        "PHP",
        "MySQL",
        "ACF",
        "HTML/CSS",
        "CSV Processing",
        "Data Migration",
        "Technical SEO",
        "DNS",
      ],
      diagramTitle: "// MIGRATION PIPELINE OVERVIEW",
      diagramAriaLabel:
        "Four-stage migration flow diagram from Webflow export to WordPress launch",
      diagramSteps: [
        {
          code: "01",
          title: "Webflow Export",
          detail: "CSV collections, assets & legacy URL inventory",
        },
        {
          code: "02",
          title: "Field Mapping",
          detail: "Transform schema, multi-author & rich HTML cleanup",
        },
        {
          code: "03",
          title: "WordPress + ACF",
          detail: "Native posts, custom fields, taxonomies & media",
        },
        {
          code: "04",
          title: "SEO & Launch",
          detail: "301 redirects, QA checks & DNS cutover",
        },
      ],
      scopeDisclaimer:
        "Scope note: Physios illustrates the complexity of a custom enterprise publishing migration rather than a fixed-tier Premium package. Quantitative figures and screenshots are only published after source verification and client approval.",
    },
    process: {
      heading: "process",
      intro:
        "...A six-stage workflow designed to minimize risk and keep your content model intact from audit to handoff.",
      steps: [
        {
          number: "01",
          title: "discovery & technical audit",
          description:
            "Review your existing Webflow project, static pages, CMS collections, relationships, custom code, integrations, hosting environment and technical SEO requirements to confirm package fit and written scope.",
        },
        {
          number: "02",
          title: "backup & field mapping",
          description:
            "Export accessible CMS data and media assets, document current URLs, map content fields and design the target WordPress architecture. Export availability depends on your Webflow plan and permissions.",
        },
        {
          number: "03",
          title: "wordpress setup & recreation",
          description:
            "Configure a separate staging environment, theme/templates and responsive layout, then build the agreed content models, Advanced Custom Fields (ACF) and taxonomies.",
        },
        {
          number: "04",
          title: "content & media migration",
          description:
            "Transform and import structured CSV data, map author and category relationships, preserve rich HTML formatting and transfer agreed images and multimedia assets.",
        },
        {
          number: "05",
          title: "seo & quality assurance",
          description:
            "Transfer agreed SEO metadata, implement 301 redirects, inspect representative pages and relationships, verify internal links and test responsive behavior across desktop and mobile.",
        },
        {
          number: "06",
          title: "launch & handoff",
          description:
            "Deploy within agreed scope, coordinate DNS/SSL updates when applicable, run post-launch checks and hand over dashboard access and guidance. Keep your source project and rollback plan available until acceptance checks pass.",
        },
      ],
    },
    pricing: {
      heading: "pricing",
      intro:
        "...Starting USD packages for clearly scoped migrations. Every project is reviewed first so you receive an accurate quote before committing.",
      startingLabel: "STARTING AT",
      deliveryLabel: "EST. DELIVERY",
      includedHeading: "// INCLUDED IN SCOPE",
      packages: [
        {
          id: "essential",
          tierLabel: "TIER 01 // STATIC",
          name: "Essential Migration",
          startingPrice: "$150 USD",
          delivery: "7 days",
          summary:
            "Migrate up to 5 pages from Webflow to WordPress, including responsive design, images and basic SEO.",
          highlights: [
            { label: "Static pages", value: "Up to 5" },
            { label: "CMS entries", value: "Not included" },
            { label: "Migration support", value: "3 days" },
          ],
          inclusions: [
            "Backup & migration setup",
            "WordPress installation & base setup",
            "Responsive design recreation",
            "Images within page scope",
            "Basic SEO metadata within scope",
            "Production deployment",
          ],
          ctaLabel: "{select_essential}",
        },
        {
          id: "professional",
          tierLabel: "TIER 02 // CMS + SEO",
          name: "Professional Migration",
          startingPrice: "$450 USD",
          delivery: "14 days",
          featured: true,
          featuredBadge: "MOST COMMON",
          summary:
            "Migrate up to 10 pages and 100 CMS entries, including custom fields, images and SEO redirects.",
          highlights: [
            { label: "Static pages", value: "Up to 10" },
            { label: "CMS scope", value: "Up to 100 entries / 2 collections" },
            { label: "Migration support", value: "7 days" },
          ],
          inclusions: [
            "Everything in Essential Migration",
            "Structured CMS data migration",
            "ACF & custom post types as needed",
            "Full image & media transfer in scope",
            "SEO metadata & 301 redirects",
            "DNS configuration if needed",
          ],
          ctaLabel: "{select_professional}",
        },
        {
          id: "advanced",
          tierLabel: "TIER 03 // PUBLISHING",
          name: "Advanced CMS Migration",
          startingPrice: "$1,250 USD",
          delivery: "30 days",
          summary:
            "Migrate up to 20 pages and 500 CMS entries, including ACF, content relationships and SEO redirects.",
          highlights: [
            { label: "Static pages", value: "Up to 20" },
            { label: "CMS scope", value: "Up to 500 entries / 5 collections" },
            { label: "Migration support", value: "14 days" },
          ],
          inclusions: [
            "Everything in Professional Migration",
            "Multiple-author functionality if agreed",
            "Complex content relationships if agreed",
            "Expanded ACF & editorial taxonomy setup",
            "URL mapping, metadata & 301 redirects",
            "DNS configuration & production deployment",
          ],
          ctaLabel: "{select_advanced}",
        },
      ],
      enterprise: {
        badge: "CUSTOM // ENTERPRISE MIGRATION",
        title: "Larger Publishers & Complex Architectures",
        priceRange: "Starting around $1,500–$2,500+ USD",
        description:
          "Tailored for digital magazines, academic publishers and content platforms with hundreds or thousands of records, complex editorial relationships, custom import scripts, multilingual content or advanced third-party integrations.",
        physiosNote:
          "Requires a technical assessment and written custom quotation. The Physios migration is an example of custom enterprise-level scope.",
        ctaLabel: "{request_custom_quote}",
      },
      qualifiersNote:
        "All prices are starting estimates in USD subject to technical review and written scope. Delivery timelines begin once access, scope and required assets are available. Hosting, domains, paid themes and premium plugin licenses are purchased separately.",
      extrasHeading: "add_ons",
      extrasIntro:
        "...Fixed-price extras cover defined, measurable additions to an agreed migration scope.",
      extrasColumns: {
        extra: "Add-on",
        scope: "Defined Scope",
        price: "Additional Price",
        time: "Est. Time",
      },
      extrasPrimaryLabel: "Core Add-on",
      extrasOptionalLabel: "Optional Proposal",
      extras: [
        {
          title: "Additional Page",
          scope: "One additional static page",
          price: "$35 USD",
          time: "+1 day",
          tier: "primary",
        },
        {
          title: "100 CMS Entries",
          scope: "Up to 100 additional entries using an existing content structure",
          price: "$100 USD",
          time: "+2 days",
          tier: "primary",
        },
        {
          title: "Extra CMS Collection",
          scope: "One extra collection with agreed custom fields",
          price: "$150 USD",
          time: "+3 days",
          tier: "primary",
        },
        {
          title: "Custom PHP Script",
          scope: "Script for a predefined and agreed migration task",
          price: "From $250 USD",
          time: "~5 days",
          tier: "primary",
        },
        {
          title: "Speed Optimization",
          scope: "Agreed image, caching and loading optimizations",
          price: "$100 USD",
          time: "+3 days",
          tier: "primary",
        },
        {
          title: "30-Day Migration Support",
          scope: "30 additional days of migration-related defect support",
          price: "$150 USD",
          time: "No extra delivery time",
          tier: "optional",
        },
        {
          title: "Additional Language",
          scope: "Additional language for agreed content scope",
          price: "From $250 USD",
          time: "~5 days",
          tier: "optional",
        },
      ],
      extrasDisclaimer:
        "Support add-ons cover migration-related defects rather than new feature development or general site maintenance. Speed optimization applies agreed best practices without guaranteeing a specific score.",
    },
    faq: {
      heading: "faq",
      intro:
        "...Practical answers on access, design fidelity, SEO redirects, hosting and timelines.",
      items: [
        {
          question: "What do you need to start the migration?",
          answer:
            "I will need your current site URL, authorized access to your Webflow project, relevant WordPress hosting access and your migration requirements. I review every project before starting so we agree on scope upfront.",
        },
        {
          question: "Do you need access to my Webflow account?",
          answer:
            "Yes, when necessary to review the design, CMS collections, content and assets. Please provide authorized project access through a workspace invitation or a dedicated temporary collaborator account with the minimum necessary permissions. Do not submit your personal password through the inquiry form. If direct access is unavailable, we can discuss authorized exports or another suitable workflow.",
        },
        {
          question: "Will my WordPress site look like my original Webflow site?",
          answer:
            "I recreate the agreed design, layout, typography and responsive structure as closely as possible. Certain Webflow-specific animations and interactions may require separate development.",
        },
        {
          question: "Can you migrate my Webflow CMS collections?",
          answer:
            "Yes. I can migrate articles, categories, authors, images, custom fields and content relationships using native WordPress features, custom post types and ACF as appropriate to the selected package.",
        },
        {
          question: "Will I lose my SEO rankings after the migration?",
          answer:
            "I follow technical SEO migration best practices, including preserving URL structures where possible, transferring agreed metadata and implementing 301 redirects. However, unchanged search engine rankings cannot be guaranteed.",
        },
        {
          question: "Can you migrate large sites with hundreds of articles?",
          answer:
            "Yes. I have experience with complex publishing platforms and structured editorial content. Large projects and advanced content relationships may require a custom offer.",
        },
        {
          question: "Will there be downtime during migration?",
          answer:
            "Whenever possible, I develop and test the new WordPress implementation in a separate staging environment before switching the domain. This helps minimize disruption, though zero downtime is not guaranteed.",
        },
        {
          question: "Are hosting, domains and premium plugin licenses included?",
          answer:
            "No. Hosting, domains, premium themes, paid plugin licenses and other third-party costs are not included. I can help you select and configure the necessary services.",
        },
        {
          question: "Will I be able to manage my content after migration?",
          answer:
            "Yes. The agreed WordPress content structure is designed so you can manage pages, articles, images and other migrated content through the WordPress dashboard. Any custom functionality or additional training should be agreed in advance.",
        },
        {
          question: "Should I contact you before ordering?",
          answer:
            "Yes. Every project has a different level of complexity. Request an assessment of your pages, CMS structure, custom code, integrations and migration requirements so I can recommend the right package or prepare a custom quote.",
        },
      ],
    },
    form: {
      sectionHeading: "request_a_quote",
      sectionIntro:
        "...Share your current Webflow URL and content scope so I can evaluate the project and recommend the right migration plan.",
      securityBannerTitle: "// SECURITY NOTICE — NO CREDENTIALS HERE",
      securityBannerBody:
        "Do not enter passwords, API tokens, recovery codes, or database credentials in this form. Delegated or temporary access is arranged securely only after scope is agreed.",
      fieldsetContact: "01 // CONTACT & CURRENT PROJECT",
      fieldsetScope: "02 // MIGRATION SCOPE & DESIGN",
      fieldsetTechnical: "03 // TECHNICAL & LAUNCH DETAILS",
      nameLabel: "Name",
      namePlaceholder: "_your_name *",
      emailLabel: "Email",
      emailPlaceholder: "_you@domain.com *",
      webflowUrlLabel: "Current Webflow site URL",
      webflowUrlPlaceholder: "https://your-site.webflow.io",
      webflowUrlHelp: "Include https:// so I can inspect the live structure.",
      sizeEstimateLabel:
        "Approximate static pages, CMS collections, and CMS entries",
      sizeEstimatePlaceholder:
        "e.g., 8 static pages, 2 collections, ~120 articles — or click 'Not sure'",
      sizeEstimateNotSureBtn: "Set 'Not sure'",
      sizeEstimateNotSureValue: "Not sure",
      packageLabel: "Preferred package",
      packageOptions: [
        { value: "essential", label: "Essential Migration (from $150 USD)" },
        {
          value: "professional",
          label: "Professional Migration (from $450 USD)",
        },
        { value: "advanced", label: "Advanced CMS Migration (from $1,250 USD)" },
        {
          value: "custom",
          label: "Enterprise / Custom Migration ($1,500–$2,500+)",
        },
        { value: "not-sure", label: "Not sure yet — recommend a package" },
      ],
      hostingLabel: "Do you already have WordPress-compatible hosting?",
      hostingOptions: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
        { value: "need-help", label: "Need help choosing" },
        { value: "not-sure", label: "Not sure" },
      ],
      wpInstalledLabel: "Is WordPress already installed?",
      wpInstalledOptions: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
        { value: "not-sure", label: "Not sure" },
      ],
      designLabel: "Design preferences",
      designOptions: [
        { value: "preserve", label: "Preserve original design" },
        { value: "minor-changes", label: "Preserve with minor changes" },
        { value: "redesign", label: "Redesign (quoted separately)" },
        { value: "not-sure", label: "Not sure" },
      ],
      customFeaturesLabel:
        "Custom JavaScript, animations, forms, or integrations",
      customFeaturesPlaceholder:
        "Describe embeds, Webflow animations, forms, or third-party integrations (or write 'None' / 'Not sure')",
      seoLabel: "URL / SEO requirements",
      seoOptions: [
        {
          value: "preserve-all",
          label: "Preserve existing URLs, metadata & 301 redirects",
        },
        { value: "need-guidance", label: "Need guidance" },
        { value: "other", label: "Other (describe below)" },
      ],
      dnsLabel: "DNS and deployment assistance",
      dnsOptions: [
        { value: "yes", label: "Yes, assist with deployment & DNS" },
        { value: "no", label: "No, my team will handle deployment" },
        { value: "need-guidance", label: "Need guidance" },
      ],
      accessLabel: "Can you provide authorized Webflow project access?",
      accessOptions: [
        { value: "yes", label: "Yes (workspace invite or temporary access)" },
        { value: "need-guidance", label: "Need guidance on how to share safely" },
        { value: "not-sure", label: "Not sure" },
      ],
      additionalLabel:
        "Additional requirements, budget range, or desired launch date",
      additionalPlaceholder:
        "Share timeline goals, multilingual needs, supporting links, or questions...",
      selectPlaceholder: "Select an option...",
      requiredMark: "*",
      optionalTag: "(optional)",
      dataNotice:
        "Frontend-only preview: no information entered here is stored on a server or sent automatically yet. When a submission backend is connected, your inquiry details will be used solely to review and respond to your migration request.",
      submitLabel: "Prepare Quote Request",
      resetLabel: "Reset Form",
      errorSummary:
        "// Please review the highlighted required fields before continuing.",
      errorRequired: "This field is required.",
      errorEmail: "Enter a valid email address.",
      errorUrl: "Enter a valid URL starting with http:// or https://.",
      previewBadge: "// FRONTEND PREVIEW — BACKEND NOT CONNECTED YET",
      previewTitle: "Your migration brief is ready (not transmitted yet)",
      previewBody:
        "This site is currently running in frontend-only mode, so no email was sent automatically. Copy your structured brief below or send it directly via email:",
      copyBriefLabel: "{copy_project_brief}",
      copiedBriefLabel: "{copied_to_clipboard ✓}",
      mailtoLabel: "{send_via_email ↗}",
      mailtoSubjectPrefix: "Webflow to WordPress Migration Quote — ",
      briefHeading: "WEBFLOW TO WORDPRESS MIGRATION INQUIRY",
      notProvided: "Not specified",
    },
    onboarding: {
      toggleLabel:
        "// POST-ACCEPTANCE ACCESS CHECKLIST (ONLY AFTER SCOPE AGREEMENT)",
      intro:
        "To keep your accounts secure, access is only requested once we agree on written scope and deliverables—never via the public quote form:",
      items: [
        "Authorized Webflow workspace or site access with minimum necessary permissions (or authorized CMS exports and assets).",
        "Temporary WordPress administrator access when required.",
        "Hosting control panel and database access only if necessary and appropriately scoped.",
        "Domain registrar identification (e.g., Namecheap, GoDaddy, Cloudflare) and delegated DNS access or client-performed updates.",
        "CMS exports, brand assets and any relevant technical documentation.",
        "Written agreement on scope, exclusions, deliverables, deployment permissions and acceptance criteria.",
      ],
      closingNote:
        "Never share your primary personal account password. Use delegated or temporary collaborator accounts and revoke them after delivery.",
    },
    internalLinks: {
      heading: "// RELATED LINKS",
      servicesLabel: "{all_services}",
      portfolioLabel: "{view_portfolio}",
      contactLabel: "{general_contact}",
    },
  },
  es: {
    meta: {
      pageTitle: "Migración de Webflow a WordPress",
      description:
        "Migra de Webflow a WordPress con arquitectura CMS profesional, diseño responsivo, campos personalizados, transferencia de contenido y redirecciones SEO. Solicita una cotización.",
      backToServices: "<-- _volver_a_servicios",
      serviceSchemaName: "Migración de Webflow a WordPress",
      serviceSchemaType: "Migración de CMS y sitios web",
    },
    hero: {
      eyebrow: "// SERVICIO // WEBFLOW -> WORDPRESS",
      h1: "Servicios de Migración de Webflow a WordPress",
      headline:
        "Pasa de Webflow a WordPress sin dejar atrás tu contenido.",
      supportingCopy:
        "Traslada tus páginas, colecciones CMS, artículos, imágenes y estructura editorial a una plataforma WordPress flexible y mantenible. Recibe un plan de migración adaptado a tu diseño actual, modelo de contenido y requerimientos de SEO técnico.",
      primaryCta: "{ solicitar cotización }",
      secondaryCta: "{ ver caso physios }",
      trustChips: [
        "Arquitectura WordPress + ACF",
        "Migración CSV y multimedia",
        "Mapeo de URLs y redirecciones 301",
        "Soporte de ingeniería full-stack",
      ],
    },
    audience: {
      heading: "para_quién_es",
      intro:
        "...Pensado para equipos y editoriales que necesitan control total sobre su modelo de contenido, base de datos y flujo de publicación.",
      items: [
        {
          code: "01",
          title: "Empresas y equipos de marketing",
          description:
            "Organizaciones que buscan salir de la dependencia de plataforma hacia un WordPress propio y mantenible.",
        },
        {
          code: "02",
          title: "Blogs y sitios editoriales",
          description:
            "Creadores que necesitan migrar artículos, categorías, formato enriquecido, imágenes y metadatos de forma ordenada.",
        },
        {
          code: "03",
          title: "Revistas digitales y publicaciones académicas",
          description:
            "Plataformas editoriales con campos personalizados, múltiples autores y archivos históricos extensos.",
        },
        {
          code: "04",
          title: "Portales con alto volumen de contenido",
          description:
            "Proyectos con múltiples colecciones que requieren relaciones de contenido, campos personalizados y taxonomías limpias.",
        },
        {
          code: "05",
          title: "Portafolios profesionales",
          description:
            "Estudios, consultores y profesionales independientes que migran páginas estáticas y colecciones de proyectos.",
        },
      ],
    },
    scope: {
      heading: "alcance",
      intro:
        "...Entregables claros y condiciones comerciales transparentes antes de iniciar; las inclusiones dependen del paquete elegido y del alcance acordado por escrito.",
      includedTitle: "Qué se puede migrar",
      includedTag: "// CAPACIDADES",
      includedItems: [
        "Recreación de diseño responsivo alineada con la maquetación y tipografía acordadas",
        "Páginas estáticas y colecciones CMS transferidas a una estructura limpia en WordPress",
        "Procesamiento de CSV, mapeo de campos y transformación de datos para importaciones consistentes",
        "Arquitectura CMS con entradas nativas de WordPress, custom post types cuando corresponda y Advanced Custom Fields (ACF)",
        "Soporte para múltiples autores, relaciones entre contenidos y metadatos editoriales personalizados",
        "Transferencia de imágenes, multimedia y contenido HTML enriquecido dentro del alcance acordado",
        "Mapeo de URLs, migración de metadatos SEO e implementación de redirecciones 301",
        "Respaldo, entorno de pruebas (staging), QA, coordinación de DNS y despliegue a producción según alcance",
        "Evaluación de scripts PHP personalizados e integraciones cuando las herramientas estándar no bastan",
      ],
      boundariesTitle: "Límites comerciales y exclusiones",
      boundariesTag: "// CONDICIONES CLARAS",
      boundariesItems: [
        "Todos los tiempos de entrega son estimados y comienzan una vez confirmados los accesos, el alcance y los insumos",
        "Hosting, dominios, temas de pago, licencias de plugins premium y servicios de terceros se adquieren por separado por el cliente",
        "No se ofrecen migraciones ilimitadas, revisiones ilimitadas ni soporte ilimitado; cada límite se define por escrito",
        "Rediseños, tiendas e-commerce, sitios multilingües, animaciones propias de Webflow e integraciones avanzadas requieren evaluación y cotización aparte",
        "El conteo de páginas estáticas y el de registros CMS son distintos; plantillas, colecciones y relaciones se acuerdan antes de iniciar",
        "No se ofrece entrega exprés por defecto, ya que este servicio se ejecuta con rigor técnico en paralelo a un rol de desarrollo de tiempo completo",
        "Se aplican buenas prácticas de SEO técnico sin garantizar posiciones idénticas en buscadores, cero tiempo fuera de línea ni una puntuación específica de velocidad",
      ],
    },
    whyMe: {
      heading: "por_qué_elegirme",
      intro:
        "...Una migración estructurada con criterio de ingeniería, no un clonado visual básico.",
      pillars: [
        {
          symbol: "{/}",
          title: "experiencia full-stack y bases de datos",
          description:
            "...Experiencia profesional en desarrollo de software full-stack e implementación en WordPress para resolver problemas de CSV, SQL, PHP y transformación de datos más allá de un constructor visual;",
        },
        {
          symbol: "{!}",
          title: "modelado limpio de cms en wordpress",
          description:
            "...Decisiones técnicas equilibradas entre entradas nativas, custom post types y ACF para que tu equipo editorial administre el contenido sin fricción;",
        },
        {
          symbol: "{#}",
          title: "continuidad de seo técnico",
          description:
            "...Inventario de URLs, transferencia de metadatos acordados y planeación de redirecciones 301 para proteger enlaces históricos y evitar rutas rotas;",
        },
        {
          symbol: "{%}",
          title: "entrega en staging y comunicación directa",
          description:
            "...Alcance por escrito, revisión en entorno separado y trato directo con el desarrollador que ejecuta el proyecto, manteniendo tu proyecto origen a salvo hasta validar la entrega;",
        },
      ],
    },
    caseStudy: {
      heading: "caso_physios",
      intro:
        "...Ejemplo real de una migración editorial estructurada de Webflow a WordPress.",
      projectLabel: "CASO_DE_ESTUDIO // PLATAFORMA_EDITORIAL",
      projectTitle: "Physios – Migración de Webflow a WordPress",
      clientLine:
        "Revista Physios — Revista digital científica y académica mexicana",
      periodLabel: "INICIO",
      periodValue: "Enero 2026",
      industryLabel: "INDUSTRIA",
      industryValue: "Publicación digital, educación, ciencia, medios",
      liveLinkLabel: "{visitar_physios.mx ↗}",
      portfolioLinkLabel: "{leer_caso_en_portafolio}",
      previewAlt: "Portada de la revista digital Revista Physios en WordPress",
      liveUrl: "https://physios.mx/",
      narrative:
        "Physios es una revista digital científica y académica mexicana. El proyecto de migración se enfocó en trasladar su estructura de publicación de Webflow a WordPress, incluyendo artículos, autores, categorías, contenido enriquecido y metadatos editoriales. El trabajo requirió mapeo estructurado del CMS, soporte para múltiples autores, manejo de imágenes y planeación de redirecciones para URLs heredadas. El objetivo fue lograr una plataforma editorial mantenible que preserve la estructura y permita evolución futura.",
      approachTitle: "// ENFOQUE TÉCNICO",
      approachPoints: [
        "Se optó por entradas nativas de WordPress extendidas con Advanced Custom Fields (ACF) en lugar de separar innecesariamente todo el contenido en custom post types.",
        "Se estructuró soporte para más de un autor por artículo junto con categorías, minutos de lectura, banderas editoriales y referencias académicas.",
        "Se trabajó el mapeo de columnas CSV, renderizado correcto de HTML enriquecido e importación de imágenes para preservar la integridad editorial.",
        "Se mapearon URLs históricas de artículos para redirecciones y se coordinó la planeación de transición DNS hacia producción.",
      ],
      schemaTitle: "// CAMPOS EDITORIALES CSV DOCUMENTADOS EN EL MAPEO",
      schemaNote:
        "Muestra de columnas de la exportación original que evidencia una migración de contenido estructurado y no solo diseño visual:",
      schemaFields: [
        "Titulo",
        "Slug",
        "Autor / Autores",
        "Categoría",
        "Minutos de lectura",
        "Fecha de publicación",
        "Es Exclusivo / Recomendado / Editorial",
        "Cuerpo (HTML enriquecido)",
        "Sumario",
        "Imagen principal y miniatura",
        "Referencias",
        "Coincidencia de URLs heredadas",
      ],
      skillsTitle: "// STACK Y DISCIPLINAS",
      skills: [
        "Webflow",
        "WordPress",
        "PHP",
        "MySQL",
        "ACF",
        "HTML/CSS",
        "Procesamiento CSV",
        "Migración de datos",
        "SEO técnico",
        "DNS",
      ],
      diagramTitle: "// FLUJO GENERAL DE MIGRACIÓN",
      diagramAriaLabel:
        "Diagrama de flujo de migración en cuatro etapas desde la exportación de Webflow hasta el lanzamiento en WordPress",
      diagramSteps: [
        {
          code: "01",
          title: "Exportación Webflow",
          detail: "Colecciones CSV, archivos e inventario de URLs",
        },
        {
          code: "02",
          title: "Mapeo de campos",
          detail: "Transformación, multiautor y limpieza de HTML",
        },
        {
          code: "03",
          title: "WordPress + ACF",
          detail: "Entradas nativas, campos, taxonomías y medios",
        },
        {
          code: "04",
          title: "SEO y lanzamiento",
          detail: "Redirecciones 301, QA y cambio de DNS",
        },
      ],
      scopeDisclaimer:
        "Nota de alcance: Physios ilustra la complejidad de una migración editorial a medida de nivel empresarial y no equivale a un paquete fijo Premium. Las cifras cuantitativas y capturas se publican únicamente tras verificación contra fuente y autorización del cliente.",
    },
    process: {
      heading: "proceso",
      intro:
        "...Flujo de seis etapas diseñado para reducir riesgos y mantener íntegro tu modelo de contenido desde el diagnóstico hasta la entrega.",
      steps: [
        {
          number: "01",
          title: "descubrimiento y auditoría técnica",
          description:
            "Revisión del proyecto actual en Webflow, páginas estáticas, colecciones CMS, relaciones, código personalizado, integraciones, hosting y requerimientos de SEO técnico para definir el paquete adecuado y el alcance escrito.",
        },
        {
          number: "02",
          title: "respaldo y mapeo de campos",
          description:
            "Exportación de los datos y recursos accesibles del CMS, inventario de URLs actuales, mapeo de campos y planeación de la arquitectura en WordPress. La disponibilidad de exportación depende del plan y permisos en Webflow.",
        },
        {
          number: "03",
          title: "configuración de wordpress y maquetación",
          description:
            "Configuración de un entorno de pruebas (staging), tema/plantillas y diseño responsivo, además de la creación de los modelos de contenido, campos ACF y taxonomías acordadas.",
        },
        {
          number: "04",
          title: "migración de contenido y multimedia",
          description:
            "Transformación e importación de datos CSV estructurados, asignación de relaciones de autores y categorías, preservación de HTML enriquecido y transferencia de imágenes y medios acordados.",
        },
        {
          number: "05",
          title: "seo técnico y control de calidad",
          description:
            "Transferencia de metadatos SEO acordados, implementación de redirecciones 301, revisión de páginas representativas y relaciones, validación de enlaces y pruebas responsivas en escritorio y móvil.",
        },
        {
          number: "06",
          title: "lanzamiento y entrega",
          description:
            "Despliegue dentro del alcance acordado, coordinación de DNS/SSL cuando aplique, verificaciones posteriores al lanzamiento y entrega de accesos y guía básica. El proyecto origen y plan de reversión se mantienen disponibles hasta aprobar la entrega.",
        },
      ],
    },
    pricing: {
      heading: "precios",
      intro:
        "...Precios iniciales en USD para migraciones con alcance definido. Cada proyecto se evalúa primero para ofrecerte una cotización precisa antes de comprometerte.",
      startingLabel: "DESDE",
      deliveryLabel: "ENTREGA EST.",
      includedHeading: "// INCLUIDO EN EL ALCANCE",
      packages: [
        {
          id: "essential",
          tierLabel: "NIVEL 01 // ESTÁTICO",
          name: "Migración Esencial",
          startingPrice: "$150 USD",
          delivery: "7 días",
          summary:
            "Migra hasta 5 páginas de Webflow a WordPress, incluyendo diseño responsivo, imágenes y SEO básico.",
          highlights: [
            { label: "Páginas estáticas", value: "Hasta 5" },
            { label: "Registros CMS", value: "No incluido" },
            { label: "Soporte post-migración", value: "3 días" },
          ],
          inclusions: [
            "Respaldo y configuración de migración",
            "Instalación y configuración base de WordPress",
            "Recreación de diseño responsivo",
            "Imágenes dentro del alcance de páginas",
            "Metadatos SEO básicos dentro del alcance",
            "Despliegue a producción",
          ],
          ctaLabel: "{elegir_esencial}",
        },
        {
          id: "professional",
          tierLabel: "NIVEL 02 // CMS + SEO",
          name: "Migración Profesional",
          startingPrice: "$450 USD",
          delivery: "14 días",
          featured: true,
          featuredBadge: "MÁS COMÚN",
          summary:
            "Migra hasta 10 páginas y 100 registros CMS, incluyendo campos personalizados, imágenes y redirecciones SEO.",
          highlights: [
            { label: "Páginas estáticas", value: "Hasta 10" },
            { label: "Alcance CMS", value: "Hasta 100 registros / 2 colecciones" },
            { label: "Soporte post-migración", value: "7 días" },
          ],
          inclusions: [
            "Todo lo incluido en Migración Esencial",
            "Migración de datos CMS estructurados",
            "ACF y custom post types según necesidad",
            "Transferencia completa de imágenes en alcance",
            "Metadatos SEO y redirecciones 301",
            "Configuración de DNS si se requiere",
          ],
          ctaLabel: "{elegir_profesional}",
        },
        {
          id: "advanced",
          tierLabel: "NIVEL 03 // EDITORIAL",
          name: "Migración CMS Avanzada",
          startingPrice: "$1,250 USD",
          delivery: "30 días",
          summary:
            "Migra hasta 20 páginas y 500 registros CMS, incluyendo ACF, relaciones de contenido y redirecciones SEO.",
          highlights: [
            { label: "Páginas estáticas", value: "Hasta 20" },
            { label: "Alcance CMS", value: "Hasta 500 registros / 5 colecciones" },
            { label: "Soporte post-migración", value: "14 días" },
          ],
          inclusions: [
            "Todo lo incluido en Migración Profesional",
            "Soporte para múltiples autores si se acuerda",
            "Relaciones complejas de contenido si se acuerda",
            "Configuración ampliada de ACF y taxonomías",
            "Mapeo de URLs, metadatos y redirecciones 301",
            "Configuración de DNS y despliegue a producción",
          ],
          ctaLabel: "{elegir_avanzada}",
        },
      ],
      enterprise: {
        badge: "A MEDIDA // MIGRACIÓN EMPRESARIAL",
        title: "Editoriales Grandes y Arquitecturas Complejas",
        priceRange: "Desde aprox. $1,500–$2,500+ USD",
        description:
          "Ideal para revistas digitales, publicaciones académicas y plataformas de contenido con cientos o miles de registros, relaciones editoriales complejas, scripts de importación a medida, contenido multilingüe o integraciones avanzadas.",
        physiosNote:
          "Requiere diagnóstico técnico y cotización personalizada por escrito. La migración de Physios es un ejemplo de alcance empresarial a medida.",
        ctaLabel: "{solicitar_cotización_a_medida}",
      },
      qualifiersNote:
        "Todos los montos son precios iniciales en USD sujetos a evaluación técnica y alcance por escrito. Los plazos estimados inician una vez recibidos los accesos, el alcance y los insumos. Hosting, dominios, temas de pago y licencias premium se adquieren por separado.",
      extrasHeading: "extras",
      extrasIntro:
        "...Los complementos de precio fijo cubren ampliaciones concretas y medibles sobre el alcance acordado.",
      extrasColumns: {
        extra: "Complemento",
        scope: "Alcance definido",
        price: "Precio adicional",
        time: "Tiempo est.",
      },
      extrasPrimaryLabel: "Extra principal",
      extrasOptionalLabel: "Propuesta opcional",
      extras: [
        {
          title: "Página adicional",
          scope: "Una página estática adicional",
          price: "$35 USD",
          time: "+1 día",
          tier: "primary",
        },
        {
          title: "100 registros CMS",
          scope: "Hasta 100 registros adicionales usando una estructura existente",
          price: "$100 USD",
          time: "+2 días",
          tier: "primary",
        },
        {
          title: "Colección CMS extra",
          scope: "Una colección adicional con campos personalizados acordados",
          price: "$150 USD",
          time: "+3 días",
          tier: "primary",
        },
        {
          title: "Script PHP personalizado",
          scope: "Script para una tarea de migración predefinida y acordada",
          price: "Desde $250 USD",
          time: "~5 días",
          tier: "primary",
        },
        {
          title: "Optimización de velocidad",
          scope: "Optimizaciones acordadas de imágenes, caché y carga",
          price: "$100 USD",
          time: "+3 días",
          tier: "primary",
        },
        {
          title: "Soporte por 30 días",
          scope: "30 días adicionales de soporte para defectos de migración",
          price: "$150 USD",
          time: "Sin tiempo extra de entrega",
          tier: "optional",
        },
        {
          title: "Idioma adicional",
          scope: "Un idioma adicional para el alcance de contenido acordado",
          price: "Desde $250 USD",
          time: "~5 días",
          tier: "optional",
        },
      ],
      extrasDisclaimer:
        "El soporte cubre defectos derivados de la migración, no desarrollos nuevos ni mantenimiento general. La optimización de velocidad aplica prácticas acordadas sin garantizar una calificación numérica específica.",
    },
    faq: {
      heading: "faq",
      intro:
        "...Respuestas claras sobre accesos, fidelidad visual, redirecciones SEO, hosting y tiempos.",
      items: [
        {
          question: "¿Qué necesitas para iniciar la migración?",
          answer:
            "Necesitaré la URL actual de tu proyecto, acceso autorizado a tu proyecto de Webflow, acceso al hosting de WordPress correspondiente y tus requerimientos de migración. Reviso cada proyecto antes de iniciar para acordar el alcance.",
        },
        {
          question: "¿Necesitas acceso a mi cuenta de Webflow?",
          answer:
            "Sí, cuando es necesario revisar el diseño, colecciones CMS, contenido y recursos. Por favor otorga acceso autorizado mediante una invitación de workspace o una cuenta temporal de colaborador con los permisos mínimos necesarios. No envíes tu contraseña personal en el formulario. Si el acceso directo no es viable, podemos evaluar exportaciones autorizadas u otra alternativa.",
        },
        {
          question: "¿Mi sitio en WordPress se verá igual que en Webflow?",
          answer:
            "Recreo el diseño, maquetación, tipografía y estructura responsiva acordados de la forma más fiel posible. Ciertas animaciones e interacciones exclusivas de Webflow pueden requerir desarrollo aparte.",
        },
        {
          question: "¿Puedes migrar mis colecciones de Webflow CMS?",
          answer:
            "Sí. Puedo migrar artículos, categorías, autores, imágenes, campos personalizados y relaciones de contenido usando funciones nativas de WordPress, custom post types y ACF según el paquete elegido.",
        },
        {
          question: "¿Perderé mi posicionamiento SEO después de la migración?",
          answer:
            "Sigo buenas prácticas de SEO técnico para migraciones, incluyendo conservar estructuras de URL cuando sea posible, trasladar los metadatos acordados e implementar redirecciones 301. Sin embargo, no es posible garantizar posiciones idénticas en buscadores.",
        },
        {
          question: "¿Puedes migrar sitios grandes con cientos de artículos?",
          answer:
            "Sí. Tengo experiencia con plataformas editoriales complejas y contenido estructurado. Proyectos de gran volumen o con relaciones avanzadas pueden requerir una cotización a medida.",
        },
        {
          question: "¿Habrá tiempo fuera de línea durante la migración?",
          answer:
            "Siempre que sea posible desarrollo y pruebo la nueva implementación en WordPress en un entorno de staging separado antes de cambiar el dominio. Esto ayuda a minimizar interrupciones, aunque no se garantiza cero tiempo fuera de línea.",
        },
        {
          question: "¿El hosting, dominio y licencias de plugins premium están incluidos?",
          answer:
            "No. El hosting, dominios, temas premium, licencias de plugins de pago y otros costos de terceros no están incluidos. Puedo orientarte para elegir y configurar los servicios necesarios.",
        },
        {
          question: "¿Podré administrar mi contenido después de la migración?",
          answer:
            "Sí. La estructura en WordPress se diseña para que puedas gestionar páginas, artículos, imágenes y demás contenido migrado desde el panel de administración. Cualquier funcionalidad a medida o capacitación adicional se acuerda previamente.",
        },
        {
          question: "¿Debo contactarte antes de contratar?",
          answer:
            "Sí. Cada proyecto tiene un nivel distinto de complejidad. Solicita una evaluación de tus páginas, estructura CMS, código personalizado, integraciones y requerimientos para recomendarte el paquete adecuado o preparar una cotización a medida.",
        },
      ],
    },
    form: {
      sectionHeading: "solicitar_cotización",
      sectionIntro:
        "...Comparte la URL actual en Webflow y el volumen aproximado de contenido para evaluar tu proyecto y proponerte el plan adecuado.",
      securityBannerTitle: "// AVISO DE SEGURIDAD — NO ENVÍES CREDENCIALES AQUÍ",
      securityBannerBody:
        "No ingreses contraseñas, tokens de API, códigos de recuperación ni credenciales de base de datos en este formulario. Los accesos delegados o temporales se coordinan de forma segura únicamente después de acordar el alcance.",
      fieldsetContact: "01 // CONTACTO Y PROYECTO ACTUAL",
      fieldsetScope: "02 // ALCANCE DE MIGRACIÓN Y DISEÑO",
      fieldsetTechnical: "03 // DETALLES TÉCNICOS Y LANZAMIENTO",
      nameLabel: "Nombre",
      namePlaceholder: "_tu_nombre *",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "_tu@dominio.com *",
      webflowUrlLabel: "URL actual en Webflow",
      webflowUrlPlaceholder: "https://tu-sitio.webflow.io",
      webflowUrlHelp: "Incluye https:// para poder revisar la estructura pública.",
      sizeEstimateLabel:
        "Número aproximado de páginas estáticas, colecciones CMS y registros CMS",
      sizeEstimatePlaceholder:
        "Ej.: 8 páginas, 2 colecciones, ~120 artículos — o haz clic en 'No estoy seguro'",
      sizeEstimateNotSureBtn: "Marcar 'No estoy seguro'",
      sizeEstimateNotSureValue: "No estoy seguro",
      packageLabel: "Paquete de interés",
      packageOptions: [
        { value: "essential", label: "Migración Esencial (desde $150 USD)" },
        {
          value: "professional",
          label: "Migración Profesional (desde $450 USD)",
        },
        {
          value: "advanced",
          label: "Migración CMS Avanzada (desde $1,250 USD)",
        },
        {
          value: "custom",
          label: "Empresarial / A medida ($1,500–$2,500+ USD)",
        },
        { value: "not-sure", label: "Aún no estoy seguro — recomiéndame uno" },
      ],
      hostingLabel: "¿Ya cuentas con hosting compatible con WordPress?",
      hostingOptions: [
        { value: "yes", label: "Sí" },
        { value: "no", label: "No" },
        { value: "need-help", label: "Necesito ayuda para elegir" },
        { value: "not-sure", label: "No estoy seguro" },
      ],
      wpInstalledLabel: "¿WordPress ya está instalado?",
      wpInstalledOptions: [
        { value: "yes", label: "Sí" },
        { value: "no", label: "No" },
        { value: "not-sure", label: "No estoy seguro" },
      ],
      designLabel: "Preferencias de diseño",
      designOptions: [
        { value: "preserve", label: "Conservar el diseño original" },
        { value: "minor-changes", label: "Conservar con ajustes menores" },
        { value: "redesign", label: "Rediseño (se cotiza por separado)" },
        { value: "not-sure", label: "No estoy seguro" },
      ],
      customFeaturesLabel:
        "JavaScript personalizado, animaciones, formularios o integraciones",
      customFeaturesPlaceholder:
        "Describe embeds, animaciones de Webflow, formularios o integraciones (o escribe 'Ninguno' / 'No estoy seguro')",
      seoLabel: "Requerimientos de URL / SEO",
      seoOptions: [
        {
          value: "preserve-all",
          label: "Conservar URLs existentes, metadatos y redirecciones 301",
        },
        { value: "need-guidance", label: "Necesito orientación" },
        { value: "other", label: "Otro (detallar abajo)" },
      ],
      dnsLabel: "Apoyo con DNS y despliegue",
      dnsOptions: [
        { value: "yes", label: "Sí, apoyo con despliegue y DNS" },
        { value: "no", label: "No, mi equipo hará el despliegue" },
        { value: "need-guidance", label: "Necesito orientación" },
      ],
      accessLabel: "¿Puedes otorgar acceso autorizado al proyecto de Webflow?",
      accessOptions: [
        {
          value: "yes",
          label: "Sí (invitación de workspace o acceso temporal)",
        },
        {
          value: "need-guidance",
          label: "Necesito orientación para compartirlo de forma segura",
        },
        { value: "not-sure", label: "No estoy seguro" },
      ],
      additionalLabel:
        "Requerimientos adicionales, presupuesto estimado o fecha objetivo",
      additionalPlaceholder:
        "Comparte fechas deseadas, necesidades multilingües, enlaces de referencia o dudas...",
      selectPlaceholder: "Selecciona una opción...",
      requiredMark: "*",
      optionalTag: "(opcional)",
      dataNotice:
        "Vista previa solo frontend: los datos ingresados aquí todavía no se almacenan en ningún servidor ni se envían automáticamente. Cuando se conecte el backend, esta información se usará únicamente para evaluar y responder a tu solicitud.",
      submitLabel: "Preparar solicitud",
      resetLabel: "Limpiar formulario",
      errorSummary:
        "// Revisa los campos obligatorios marcados antes de continuar.",
      errorRequired: "Este campo es obligatorio.",
      errorEmail: "Ingresa un correo electrónico válido.",
      errorUrl: "Ingresa una URL válida que comience con http:// o https://.",
      previewBadge: "// VISTA PREVIA FRONTEND — BACKEND PENDIENTE",
      previewTitle: "Tu resumen de proyecto está listo (aún no se envió)",
      previewBody:
        "Este formulario opera actualmente solo en frontend, por lo que no se transmitió ningún correo automáticamente. Copia tu resumen estructurado o envíalo directamente por correo:",
      copyBriefLabel: "{copiar_resumen}",
      copiedBriefLabel: "{copiado_al_portapapeles ✓}",
      mailtoLabel: "{enviar_por_correo ↗}",
      mailtoSubjectPrefix: "Cotización Migración Webflow a WordPress — ",
      briefHeading: "SOLICITUD DE MIGRACIÓN WEBFLOW A WORDPRESS",
      notProvided: "No especificado",
    },
    onboarding: {
      toggleLabel:
        "// LISTA DE ACCESOS POST-ACEPTACIÓN (SOLO TRAS ACORDAR ALCANCE)",
      intro:
        "Para proteger tus cuentas, los accesos técnicos solo se solicitan después de acordar por escrito el alcance y los entregables—nunca mediante el formulario público:",
      items: [
        "Acceso autorizado al workspace o proyecto de Webflow con los permisos mínimos necesarios (o exportaciones autorizadas y recursos).",
        "Acceso temporal de administrador en WordPress cuando se requiera.",
        "Acceso al panel de hosting y base de datos únicamente si es necesario y con alcance acotado.",
        "Identificación del registrador de dominio (ej. Namecheap, GoDaddy, Cloudflare) y acceso DNS delegado o cambios ejecutados por el cliente.",
        "Exportaciones del CMS, recursos de marca y documentación técnica relevante.",
        "Acuerdo por escrito sobre alcance, exclusiones, entregables, permisos de despliegue y criterios de aceptación.",
      ],
      closingNote:
        "Nunca compartas la contraseña principal de tu cuenta personal. Utiliza accesos delegados o temporales y revócalos al finalizar la entrega.",
    },
    internalLinks: {
      heading: "// ENLACES RELACIONADOS",
      servicesLabel: "{todos_los_servicios}",
      portfolioLabel: "{ver_portafolio}",
      contactLabel: "{contacto_general}",
    },
  },
};

export function getWebflowMigrationData(
  locale: Locale
): WebflowMigrationContent {
  return webflowMigrationData[locale] ?? webflowMigrationData.en;
}
