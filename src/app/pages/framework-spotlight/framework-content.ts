import { IconNames } from 'src/assets/icons';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

type RelatedArticle = {
  name: string;
  author: string;
  category: string;
  preview: string;
  url: string;
};

export type FrameworkContentType = {
  frameworkName: string;
  heroTitle: string;
  heroDescription: string;
  heroVideoUrl: string;
  heroBackground: FrameworkHeroBackgrounds;
  sectionTitle1: string;
  sectionDescription1: string;
  sectionTitle2: string;
  section2IconName: string;
  sectionDescription2: string;
  sectionTitle3: string;
  sectionTitle3a: string;
  sectionDescription3a: string;
  sectionTitle3b: string;
  sectionDescription3b: string;
  sectionTitle3c: string;
  sectionDescription3c: string;
  sectionTitle4: string;
  sectionDescription4: string;
  section4ImageUrl: string;
  sectionTitle5: string;
  sectionDescription5: string;
  relatedArticles?: RelatedArticle[];
  metadata: FrameworkMetadata;
};

type FrameworkMetadata = {
  canonicalPath: string;
  title: string;
  fixedTags: Object[];
  dynamicTags: Object[];
  jsonLD: null;
};

export enum FrameworkHeroBackgrounds {
  BLUE = 'BLUE',
  GOLD = 'GOLD',
  ORANGE = 'GOLD',
}

interface FrameworksContentInterface {
  iso27001: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  gitc: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  cis: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  pci4: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  pcidss: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  nist80053: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  gdpr: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  nistcsf: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  hipaa: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  soc2: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  nist171: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  cmmc: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  nistairmf: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
  ftc: {
    frameworkName: string;
    heroTitle: string;
    heroDescription: string;
    heroVideoUrl: string;
    heroBackground: FrameworkHeroBackgrounds;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    section2IconName: string;
    sectionTitle3: string;
    sectionTitle3a: string;
    sectionDescription3a: string;
    sectionTitle3b: string;
    sectionDescription3b: string;
    sectionTitle3c: string;
    sectionDescription3c: string;
    sectionTitle4: string;
    sectionDescription4: string;
    section4ImageUrl: string;
    sectionTitle5: string;
    sectionDescription5: string;
    relatedArticles: RelatedArticle[];
    metadata: FrameworkMetadata;
  };
}

export const FrameworksContent: FrameworksContentInterface = {
  iso27001: {
    frameworkName: 'ISO 27001',
    heroTitle: 'A Clear Path to ISO 27001',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines ISO 27001 alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/iso-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What Is ISO 27001?',
    sectionDescription1:
      'ISO 27001 is a set of requirements focused on the information security management system (ISMS) of organizations of any size.  ISO 27001 is widely accepted globally and sets your organization up for growth in markets like the EU and Japan.',
    sectionTitle2: 'Get ISO 27001 assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to ISO 27001. Tentacle recommends key policies, processes, and procedures needed for ISO 27001 to help you streamline the assessment process.',
    section2IconName: IconNames.ISO,
    sectionTitle3: 'ISO 27001 Considerations',
    sectionTitle3a: 'What is the primary goal of ISO 27001?',
    sectionDescription3a:
      "Aligning with ISO 27001 supports the organization's overall security posture and demonstrates to potential customers, partners, vendors, and stakeholders from around the world the importance placed on secure operating procedures.",
    sectionTitle3b: 'How does ISO 27001 help validate security?',
    sectionDescription3b:
      'The ISO 27001 standard helps organizations identify information security risks to their system and provides the corresponding controls to address them.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against ISO 27001?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 181 total controls within ISO 27001 so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to ISO 27001?',
    sectionDescription4:
      'Banks, insurance companies, brokerage houses, and other financial institutions typically align with ISO 27001. However, any organization with financial information, sensitive data, employee information, or information shared with third parties can benefit from ISO 27001.',
    section4ImageUrl: 'assets/mocks/frameworks/iso-card.svg',
    sectionTitle5: 'Harness the Security of ISO 27001 with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your ISO 27001 Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'ISO 27001 Compliance Checklist: Simplified Implementation Guide',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "ISO 27001 offers organizations a systematic and holistic approach to safeguarding their critical data, whether it's confidential customer information, financial records, or intellectual property...",
        url: 'iso-27001-compliance-checklist',
      },
      {
        name: 'Navigating ISO 27001 Controls: An In-Depth Overview',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'ISO 27001 controls are measures, policies, processes, and procedures that organizations must adopt to meet the security requirements set forth in the ISO 27001 standard...',
        url: 'iso-27001-controls',
      },
      {
        name: 'Exploring ISO 27001 Audits: Types, Importance, and Execution Tactics',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "These audits not only confirm adherence to the ISO/IEC 27001 standard but also assess the effectiveness of an organization's Information Security Management System (ISMS)...",
        url: 'iso-27001-audit',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.ISO,
  },
  pci4: {
    frameworkName: 'PCI 4.0',
    heroTitle: 'A Clear Path to PCI 4.0',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines PCI 4.0 alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/pci4-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What is PCI 4.0?',
    sectionDescription1:
      'PCI 4.0 is the latest major iteration of the payment card industry security standard, implementing significant changes in requirements with a focus on maintaining continuous security and providing new methods to meet compliance.',
    sectionTitle2: 'Get PCI 4.0 assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to PCI 4.0. Tentacle recommends key policies, processes, and procedures needed for PCI 4.0 to help you streamline the assessment process.',
    section2IconName: IconNames.PCI4,
    sectionTitle3: 'PCI 4.0 Considerations',
    sectionTitle3a: 'What is the primary goal of PCI 4.0?',
    sectionDescription3a:
      'The primary goal of PCI DSS 4.0 is to continue to evolve the standard to meet the changing security needs of the payment industry and address new technologies being implemented.',
    sectionTitle3b: 'How does PCI 4.0 help validate security?',
    sectionDescription3b:
      'PCI DSS 4.0 helps validate security by enhancing payment validation methods and procedures through improved self-assessment questionnaires, compliance reporting templates, and new requirements focused on detecting and preventing emerging threats.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against PCI 4.0?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 326 total controls within PCI DSS so you fully understand how your security program maps to the standard.',
    sectionTitle4: 'Who typically adheres to PCI 4.0?',
    sectionDescription4:
      'Any company that processes, stores, transmits, or impacts the security of cardholder payment data typically must adhere to PCI DSS 4.0.',
    section4ImageUrl: 'assets/mocks/frameworks/pci4-card.svg',
    sectionTitle5: 'Harness the Security of PCI 4.0 with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your PCI 4.0 Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'Key Changes in PCI DSS 4.0: What You Need to Know',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'This blog post will outline the motivation behind the update, explain the implementation timeframes, summarize key changes, and describe what PCI DSS 4.0 means for merchants and service providers...',
        url: 'pci-dss-4.0-changes',
      },
      {
        name: 'What You Need to Know About PCI 4.0 Requirements',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'In this article we break down exactly what comprises PCI DSS 4.0, new obligations around access controls and monitoring, and how businesses can prepare for future adoption...',
        url: 'pci-dss-4.0-requirements',
      },
      {
        name: 'PCI 4.0: Stronger Password Requirements for Improved Data Security',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'The release of PCI DSS version 4.0 brings stronger password protections for safeguarding cardholder data. Compliance with the updated requirements aims to reduce data breaches stemming from weak or compromised credentials...',
        url: 'pci-dss-4.0-password-requirements',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.PCI4,
  },
  pcidss: {
    frameworkName: 'PCI DSS',
    heroTitle: 'A Clear Path to PCI DSS',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines PCI DSS alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/pci-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.GOLD,
    sectionTitle1: 'What Is PCI DSS?',
    sectionDescription1:
      'The Payment Card Industry Data Security Standard  (PCI DSS) is a global information security requirement for any organization that processes or stores cardholder data.',
    sectionTitle2: 'Get PCI DSS assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to PCI DSS. Tentacle recommends key policies, processes, and procedures needed for PCI DSS to help you streamline the assessment process.',
    section2IconName: IconNames.PCI,
    sectionTitle3: 'PCI DSS Considerations',
    sectionTitle3a: 'What is the primary goal of PCI DSS?',
    sectionDescription3a:
      'The goal of PCI DSS is to protect cardholder data and is a global standard that helps organizations securely process payments.',
    sectionTitle3b: 'How does PCI DSS help validate security?',
    sectionDescription3b:
      "The PCI DSS puts a framework in place that encourages regular review and process improvement. Aligning with the standard helps ensure the safety and security of customers' card data.",
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against PCI DSS?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 281 total controls within PCI DSS so you fully understand how your security program maps to the standard.',
    sectionTitle4: 'Who typically adheres to PCI DSS?',
    sectionDescription4:
      'PCI DSS is a requirement for any organization that stores, processes, and/or transmits cardholder data from any of the five major credit card brands. This is regardless of size or transaction volume of the credit card.',
    section4ImageUrl: 'assets/mocks/frameworks/pci-card.svg',
    sectionTitle5: 'Harness the Security of PCI DSS with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your PCI DSS Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'The Complete PCI DSS Compliance Checklist With All 12 Requirements',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'This comprehensive PCI DSS compliance checklist covers everything you need to know to achieve and maintain compliance...',
        url: 'pci-dss-compliance-checklist',
      },
      {
        name: 'The Complete Guide to PCI DSS Audits: Requirements, Process and Best Practices for Success',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'PCI DSS audits thoroughly inspect the policies, procedures, and systems that merchants or service providers have in place to secure payment card information and transactions...',
        url: 'pci-dss-audit',
      },
      {
        name: 'Who Does PCI DSS Apply To? An Extensive Guide',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'In this comprehensive guide, we’ll cover everything you need to know about who needs to comply with PCI DSS and why it matters...',
        url: 'who-does-pci-dss-apply-to',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.PCIDSS,
  },
  gdpr: {
    frameworkName: 'GDPR',
    heroTitle: 'A Clear Path to GDPR',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines GDPR alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/gdpr-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What Is GDPR?',
    sectionDescription1:
      'The General Data Protection Regulation (GDPR) is a set of legal regulations designed to protect the personal data and privacy of individuals in the EU. GDPR sets your organization up for growth in the EU.',
    sectionTitle2: 'Get GDPR assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to GDPR. Tentacle recommends key policies, processes, and procedures needed for GDPR to help you streamline the assessment process.',
    section2IconName: IconNames.GDPR,
    sectionTitle3: 'GDPR Considerations',
    sectionTitle3a: 'What is the primary goal of GDPR?',
    sectionDescription3a:
      'Aligning with the General Data Protection Regulation (GDPR) enables your organization to do business that requires storing or processing personally identifiable information of residents of the EU.',
    sectionTitle3b: 'How does GDPR help validate security?',
    sectionDescription3b:
      'GDPR is a comprehensive data privacy law that establishes a framework for the collection, processing, storage, and transfer of personal data. It helps ensure your organization is securely processing personal data.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against GDPR?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 647 total controls within GDPR so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to GDPR?',
    sectionDescription4:
      'Any organization that collects or processes the personal data of any residents of the European Union. For example, any business that accepts orders from EU-based users must align with GDPR.',
    section4ImageUrl: 'assets/mocks/frameworks/gdpr-card.svg',
    sectionTitle5: 'Harness the Security of GDPR with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your GDPR Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'The Complete Guide to GDPR Compliance Certification',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Obtaining GDPR compliance certification demonstrates to customers and regulatory authorities that your organization takes data protection seriously. This guide covers everything you need to know about GDPR compliance and certification...',
        url: 'gdpr-certification',
      },
      {
        name: "GDPR Compliance: A Beginner's Guide for Small Businesses",
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Although created for the EU, the GDPR has global implications as it applies to all companies that offer goods or services to EU data subjects, regardless of the company’s location. This means small businesses in the US and beyond need to comply if they have EU customers...',
        url: 'gdpr-for-small-business',
      },
      {
        name: 'How to Conduct a GDPR Compliance Audit: An In-Depth Guide for Businesses',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'A GDPR compliance audit is a systematic, independent assessment and review of an organization’s data policies, procedures, and practices. It determines the extent to which these adhere to the requirements and principles of the GDPR...',
        url: 'gdpr-compliance-audit',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.GDPR,
  },
  hipaa: {
    frameworkName: 'HIPAA',
    heroTitle: 'A Clear Path to HIPAA',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines HIPAA alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/hipaa-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.ORANGE,
    sectionTitle1: 'What Is HIPAA?',
    sectionDescription1:
      'Health Insurance Portability and Accountability Act (HIPAA) ensures that organizations that access, store, or process sensitive patient health information, in the United States, follow best practices to keep this protected data secure.',
    sectionTitle2: 'Get HIPAA assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to HIPAA. Tentacle recommends key policies, processes, and procedures needed for HIPAA to help you streamline the assessment process.',
    section2IconName: IconNames.HIPAA,
    sectionTitle3: 'HIPAA Considerations',
    sectionTitle3a: 'What is the primary goal of HIPAA?',
    sectionDescription3a:
      'Aligning with HIPAA helps organizations protect the confidentiality and security of healthcare information.',
    sectionTitle3b: 'How does HIPAA help validate security?',
    sectionDescription3b:
      'HIPAA sets boundaries on the use and release of health records. It establishes appropriate safeguards that health care providers and other organizations must achieve to protect the privacy of health information.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against HIPAA?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 784 total controls within HIPAA so you fully understand how your security program maps to the standard.',
    sectionTitle4: 'Who typically adheres to HIPAA?',
    sectionDescription4:
      'Any organization that accesses, processes or stores health information in the United States must align with HIPAA. This includes healthcare providers, health insurance companies, and health maintenance organizations.',
    section4ImageUrl: 'assets/mocks/frameworks/hipaa-card.svg',
    sectionTitle5: 'Harness the Security of HIPAA with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your HIPAA Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'The Ultimate HIPAA Compliance Checklist for Healthcare Organizations',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'This comprehensive HIPAA compliance checklist breaks down the key elements healthcare entities need to have in place to protect patient privacy and health data...',
        url: 'hipaa-compliance-checklist',
      },
      {
        name: 'HIPAA Compliance for Dental Offices: A Complete Guide',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "All healthcare providers that meet HIPAA's definition of a covered entity, including most dental practices, must comply with the HIPAA regulations...",
        url: 'hipaa-compliance-for-dental-offices',
      },
      {
        name: 'Creating a HIPAA Audit Checklist',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Developing a robust HIPAA audit checklist is a critical step for healthcare organizations to ensure compliance with the Privacy, Security, Breach Notification and other rules...',
        url: 'hipaa-audit-checklist',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.HIPAA,
  },
  cis: {
    frameworkName: 'CIS',
    heroTitle: 'A Clear Path to CIS',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines CIS alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/cis-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What Is CIS?',
    sectionDescription1:
      'The Center for Internet Security (CIS) benchmarks are a set of cybersecurity standards for a range of IT systems and products. CIS benchmarks provide the baseline configurations to ensure alignment with industry accepted cybersecurity standards.',
    sectionTitle2: 'Get CIS assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to CIS. Tentacle recommends key policies, processes, and procedures needed for CIS to help you streamline the assessment process.',
    section2IconName: IconNames.CIS,
    sectionTitle3: 'CIS Considerations',
    sectionTitle3a: 'What is the primary goal of CIS?',
    sectionDescription3a:
      'Implementation of CIS can help prevent the most dangerous attacks and support compliance at organizations that utilize multi-frameworks.',
    sectionTitle3b: 'How does CIS help validate security?',
    sectionDescription3b:
      'CIS helps organizations by providing the foundation that needed to get started developing a cohesive information security strategy through 20 critical security controls.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against CIS?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 153 total controls within CIS so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to CIS?',
    sectionDescription4:
      'The Center for Internet Security (CIS) is used by educational institutions, banks, pharmaceutical companies, and other private entities.',
    section4ImageUrl: 'assets/mocks/frameworks/cis-card.svg',
    sectionTitle5: 'Harness the Security of CIS with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your CIS Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'What Are CIS Critical Security Controls? A Comprehensive Guide to the 18 Controls',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'At their core, the CIS Controls serve as actionable recommendations that organizations can leverage to identify, anticipate, and respond to digital threats effectively...',
        url: 'cis-critical-security-controls',
      },
      {
        name: 'What is CIS Compliance and What Role Do CIS Benchmarks Play?',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'CIS compliance means adhering to the cybersecurity standards and guidelines set forth by this reputable institution...',
        url: 'what-is-cis-compliance',
      },
      {
        name: 'CIS vs. NIST: A Comprehensive Comparison',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "Before we dissect the particulars of CIS, NIST, and their comparisons, it's crucial to comprehend the overarching role of cybersecurity frameworks...",
        url: 'cis-vs-nist',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.CIS,
  },
  nist80053: {
    frameworkName: 'NIST 800-53',
    heroTitle: 'A Clear Path to NIST 800-53',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines NIST 800-53 alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/nist-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.ORANGE,
    sectionTitle1: 'What Is NIST 800-53?',
    sectionDescription1:
      'Developed by the National Institute of Standards in Technology, NIST 800-53 is the most widely recognized security standard and compliance framework in the United States. It is a continuously updated framework that tries to flexibly define standards, controls, and assessments based on risk, cost-effectiveness, and capabilities.',
    sectionTitle2: 'Get NIST 800-53 assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to NIST 800-53. Tentacle recommends key policies, processes, and procedures needed for NIST 800-53 to help you streamline the assessment process.',
    section2IconName: IconNames.NIST,
    sectionTitle3: 'NIST 800-53 Considerations',
    sectionTitle3a: 'What is the primary goal of NIST 800-53?',
    sectionDescription3a:
      "The NIST 800-53 framework is designed to provide a foundation of guiding strategies, systems, and controls, that can support any organization's cybersecurity needs and priorities.",
    sectionTitle3b: 'How does NIST 800-53 help validate security?',
    sectionDescription3b:
      'NIST 800-53 provides a list of controls that support the development of secure and resilient information systems for all organizations. These controls help maintain confidentiality, availability, and integrity.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against NIST 800-53?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 1,726 total controls and sub-controls within NIST 800-53 so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to NIST 800-53?',
    sectionDescription4:
      'NIST 800-53 is mandatory only for information systems across federal government agencies and organizations doing business with them. However, the guidelines are very useful for private companies as well.',
    section4ImageUrl: 'assets/mocks/frameworks/nist-card.svg',
    sectionTitle5: 'Harness the Security of NIST 800-53 with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your NIST 800-53 Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'What is NIST SP 800-53?: Understanding the Standard and Tips for Compliance',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'NIST 800-53 has a rich history dating back to its inception as a response to the escalating technological capabilities of national adversaries. Over the years, it has evolved to encompass a comprehensive set...',
        url: 'what-is-nist-800-53',
      },
      {
        name: 'Exploring the 20 NIST SP 800-53 Control Families',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'NIST SP 800-53 consists of 20 different control families, each focusing on specific aspects of cybersecurity. These families encompass a wide range of topics...',
        url: 'nist-800-53-control-families',
      },
      {
        name: 'NIST SP 800-53 Compliance Checklist: Ensuring Data Security and Regulatory Adherence',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Whether you represent a government agency, operate as a government contractor, or simply lead an organization looking to enhance its security protocols, this comprehensive guide is designed to assist you...',
        url: 'nist-800-53-compliance-checklist',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.NIST,
  },
  cmmc: {
    frameworkName: 'CMMC',
    heroTitle: 'A Clear Path to CMMC',
    heroDescription:
      'Build trust and accelerate business growth, securely. Tentacle streamlines CMMC alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/cmmc-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.ORANGE,
    sectionTitle1: 'What Is CMMC?',
    sectionDescription1:
      'Cybersecurity Maturity Model Certification (CMMC)  is a unified standard for implementing cybersecurity across the defense industrial base (DIB) supply chain. The CMMC framework combines various cybersecurity standards and best practices.',
    sectionTitle2: 'Get CMMC assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to CMMC. Tentacle recommends key policies, processes, and procedures needed for CMMC to help you streamline the assessment process.',
    section2IconName: IconNames.CMMC,
    sectionTitle3: 'CMMC Considerations',
    sectionTitle3a: 'What is the primary goal of CMMC?',
    sectionDescription3a:
      'Aligning with CMMC helps enhance the cybersecurity posture of the defense industrial base (DIB) supply chain and to ensure that contractors and subcontractors are adequately protecting sensitive information related to national security.',
    sectionTitle3b: 'How does CMMC help validate security?',
    sectionDescription3b:
      'CMMC provides validation that a contractor has implemented appropriate cybersecurity controls and practices to protect sensitive information related to national security.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against CMMC?',
    sectionDescription3c:
      'Tentacle helps your organization navigate the 5 levels of cybersecurity maturity within CMMC, ensuring that you understand how your security program aligns with the framework. The levels build upon one another, with each requiring increasingly sophisticated cybersecurity controls and practices.',
    sectionTitle4: 'Who typically adheres to CMMC?',
    sectionDescription4:
      'All organizations that do business with the Department of Defense (DoD) and are part of the defense industrial base (DIB) supply chain, including prime contractors and subcontractors, will need to adhere to the CMMC requirements.',
    section4ImageUrl: 'assets/mocks/frameworks/cmmc-card.svg',
    sectionTitle5: 'Harness the Security of CMMC with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your CMMC Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'CMMC vs NIST 800-171: A Comparison of Two Cybersecurity Frameworks for Federal Contractors',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'As cyber threats become more sophisticated, federal agencies are increasingly concerned about protecting sensitive information from unauthorized access or disclosure...',
        url: 'cmmc-vs-nist-171',
      },
      {
        name: 'The Complete CMMC Compliance Checklist: An In-Depth Guide for DoD Contractors',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Developed by the DoD, CMMC is a unified cybersecurity standard designed to verify that contractors have adequate cybersecurity practices to protect sensitive defense information...',
        url: 'cmmc-compliance-checklist',
      },
      {
        name: 'Who Needs CMMC Certification?',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Cybersecurity is more important than ever for organizations that handle sensitive data. This is especially true for contractors working with the U.S. Department of Defense (DoD)...',
        url: 'who-needs-cmmc-certification',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.CMMC,
  },
  soc2: {
    frameworkName: 'SOC 2',
    heroTitle: 'A Clear Path to SOC 2',
    heroDescription:
      'Build trust and accelerate business growth, securely. Tentacle streamlines SOC 2 alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/soc-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What Is SOC 2?',
    sectionDescription1:
      'System and Organization Controls 2 (SOC 2) is a security framework, developed by the American Institute of CPAs (AICPA), which specifies how organizations should manage and protect customer data from unauthorized access, security incidents, and other vulnerabilities.',
    sectionTitle2: 'Get SOC 2 assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to SOC 2. Tentacle recommends key policies, processes, and procedures needed for SOC 2 to help you streamline the assessment process.',
    section2IconName: IconNames.SOC2,
    sectionTitle3: 'SOC 2 Considerations',
    sectionTitle3a: 'What is the primary goal of SOC 2?',
    sectionDescription3a:
      'Aligning with SOC 2 helps organizations demonstrate their ability to protect client and customer data.',
    sectionTitle3b: 'How does SOC 2 help validate security?',
    sectionDescription3b:
      'SOC 2 assesses the extent to which an organization complies with one or more of the five trust principles based on the systems and processes in place.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against SOC 2?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 299 total controls within SOC 2 so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to SOC 2?',
    sectionDescription4:
      'Any organization that is engaged in technology based service that stores client or customer information in the cloud. These organizations typically include Software as a Service (SaaS) companies, business intelligence companies, and managed IT and security service providers.',
    section4ImageUrl: 'assets/mocks/frameworks/soc2-card.svg',
    sectionTitle5: 'Harness the Security of SOC 2 with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your SOC 2 Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'ISO 27001 vs SOC 2: What’s the Difference?',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'While they share a common objective – safeguarding sensitive data – these frameworks diverge significantly in their methodologies and areas of applicability...',
        url: 'iso-27001-vs-soc-2',
      },
      {
        name: 'SOC 2 Compliance Checklist: A Complete Handbook',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "In this article, we'll break down how to prepare for a SOC 2 audit and provide you with a handy checklist to make sure you're on the right track...",
        url: 'soc-2-compliance-checklist',
      },
      {
        name: 'A Comprehensive Guide to SOC 2 Controls List',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'These controls are structured around a framework that includes policies, communication protocols, procedural guidelines, and vigilant monitoring...',
        url: 'soc-2-controls-list',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.SOC2,
  },
  gitc: {
    frameworkName: 'GITC',
    heroTitle: 'A Clear Path to GITC',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines GITC alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/gitc-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.GOLD,
    sectionTitle1: 'What Is GITC?',
    sectionDescription1:
      'General IT Control (GITC) is a critical component of business operations and financial information controls. The security, integrity, and\nreliability of financial information relies on proper access controls, change management, and operational controls.',
    sectionTitle2: 'Get GITC assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to GITC. Tentacle recommends key policies, processes, and procedures needed for GITC to help you streamline the assessment process.',
    section2IconName: IconNames.GITC,
    sectionTitle3: 'GITC Considerations',
    sectionTitle3a: 'What is the primary goal of GITC?',
    sectionDescription3a:
      'Aligning with GITC helps to ensure the integrity of the data and processes that the systems support within an organization.',
    sectionTitle3b: 'How does GITC help validate security?',
    sectionDescription3b:
      'GITC helps organizations with software controls, physical hardware controls, computer operations controls, data security controls, controls over the systems implementation process, and administrative controls.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against GITC?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 65 total controls within GITC so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to GITC?',
    sectionDescription4:
      'Any organizations that is trying to implement more stringent internal IT controls can find GITC to be helpful in guiding the process.',
    section4ImageUrl: 'assets/mocks/frameworks/gitc-card.svg',
    sectionTitle5: 'Harness the Security of GITC with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your GITC Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'Understanding General IT Controls (GITC) and IT General Controls (ITGC)',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'ITGC and GITC ensures that data remains accurate, that systems are accessible only to authorized personnel, and that the risk of security breaches is minimized...',
        url: 'what-is-itgc',
      },
      {
        name: 'Exploring the Controls Within General IT Controls (GITC) and IT General Controls (ITGC)',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Within the expansive landscape of GITC and ITGC controls, various critical areas stand out, each contributing to the comprehensive cybersecurity fabric...',
        url: 'itgc-controls',
      },
      {
        name: 'Demystifying General IT Controls (GITC) and IT General Controls (ITGC) Audits',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "The primary objective of GITC and ITGC audits is to ensure that an organization's IT control environment is robust, compliant, and capable of mitigating cybersecurity risks...",
        url: 'itgc-audits',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.GITC,
  },
  nistcsf: {
    frameworkName: 'NIST CSF',
    heroTitle: 'A Clear Path to NIST CSF',
    heroDescription:
      'Build trust and accelerate business growth, securely.\n Tentacle streamlines NIST CyberSecurity Framework (CSF) alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/nist-csf-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.GOLD,
    sectionTitle1: 'What Is NIST CSF?',
    sectionDescription1:
      'NIST Cybersecurity Framework (NIST CSF) is a set of entry-level guidelines for mitigating organizational cybersecurity risks. It is published by the US National Institute of Standards and Technology based on existing standards, guidelines, and practices.',
    sectionTitle2: 'Get NIST CSF assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to NIST CSF. Tentacle recommends key policies, processes, and procedures needed for NIST CSF to help you streamline the assessment process.',
    section2IconName: IconNames.CSF,
    sectionTitle3: 'NIST CSF Considerations',
    sectionTitle3a: 'What is the primary goal of NIST CSF?',
    sectionDescription3a:
      'Aligning with NIST CSF helps organizations identify a prioritized, flexible, repeatable, performance-based, and cost-effective approach to keeping data secure.',
    sectionTitle3b: 'How does NIST CSF help validate security?',
    sectionDescription3b:
      'NIST CSF is made up of standards, guidelines and practices that can be used by your organization to prevent, detect and respond to cyberattacks.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against NIST CSF?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 108 total controls within NIST CSF so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to NIST CSF?',
    sectionDescription4:
      "The Framework is designed to be applicable to any organization in any part of the critical infrastructure or broader economy. Companies from around the world have embraced the use of NIST's CyberSecurity Framework, including JP Morgan Chase, Microsoft, Boeing, Intel, and Bank of England.",
    section4ImageUrl: 'assets/mocks/frameworks/csf-card.svg',
    sectionTitle5: 'Harness the Security of NIST CSF with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your NIST CSF Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'What is NIST CSF? A Comprehensive Guide to the NIST Cybersecurity Framework',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'The NIST Cybersecurity Framework was established in response to the growing need for a unified and robust cybersecurity approach in an age marked by relentless cyber threats...',
        url: 'what-nist-cybersecurity-framework',
      },
      {
        name: 'NIST CSF vs. NIST 800-53: A Comparative Analysis',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Both NIST Cybersecurity Framework (NIST CSF) and NIST Special Publication 800-53 (NIST 800-53) serve the common goal of enhancing cybersecurity, however, they differ significantly in their approach and applicability...',
        url: 'nist-cybersecurity-framework-vs-nist-800-53',
      },
      {
        name: 'An In-Depth Overview of NIST CSF Categories',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'This guide offers a comprehensive exploration of CSF categories, shedding light on their functions and providing a roadmap for your initial steps in their utilization...',
        url: 'nist-cybersecurity-framework-categories',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.NISTCSF,
  },
  nist171: {
    frameworkName: 'NIST 171',
    heroTitle: 'A Clear Path to NIST 171',
    heroDescription:
      'Build trust and accelerate business growth, securely. Tentacle streamlines NIST 171 alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/171-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.GOLD,
    sectionTitle1: 'What Is NIST 171?',
    sectionDescription1:
      'NIST 171 is a publication by the National Institute of Standards and Technology that outlines security requirements for protecting Controlled Unclassified Information (CUI) in non-federal information systems and organizations.',
    sectionTitle2: 'Get NIST 171 assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to NIST 171. Tentacle recommends key policies, processes, and procedures needed for NIST 171 to help you streamline the assessment process.',
    section2IconName: IconNames.NIST171,
    sectionTitle3: 'NIST 171 Considerations',
    sectionTitle3a: 'What is the primary goal of NIST 171',
    sectionDescription3a:
      'Aligning with NIST 171 helps organizations safeguard Controlled Unclassified Information (CUI) and to maintain the confidentiality, integrity, and availability of that information.',
    sectionTitle3b: 'How does NIST 171 help validate security?',
    sectionDescription3b:
      'NIST 171 helps validate security by providing a comprehensive set of security requirements that organizations can use to assess the effectiveness of their security controls and to identify areas where improvements are needed.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against NIST 171?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 110 total controls within NIST 171 so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to NIST 171?',
    sectionDescription4:
      'Adhered to by non-federal organizations that handle Controlled Unclassified Information (CUI) and work with the federal government as contractors, subcontractors, or other partners. This can include organizations in a wide range of industries, such as healthcare, finance, information technology, manufacturing, and others.',
    section4ImageUrl: 'assets/mocks/frameworks/nist-171-card.svg',
    sectionTitle5: 'Harness the Security of NIST 171 with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your NIST 171 Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'Understanding NIST 800-171: A Deep Dive Into Cybersecurity Standards',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          "NIST 800-171 stands as the cornerstone of the federal government's commitment to safeguarding Controlled Unclassified Information (CUI)...",
        url: 'understanding-nist-800-171',
      },
      {
        name: 'NIST 800-171 Compliance Checklist & Prep',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Controlled Unclassified Information (CUI) is a crucial term within NIST 800-171. It refers to information that is not classified but requires protection...',
        url: 'nist-800-171-compliance-checklist',
      },
      {
        name: 'NIST 800-171 vs NIST 800-53: A Comparison of Information Security Standards',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Both frameworks provide flexibility along with stringent security to help safeguard government missions. Leverage all the guidance NIST standards have to offer to keep federal data secure and expand business opportunities...',
        url: 'nist-800-171-vs-nist-800-53',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.NIST171,
  },
  nistairmf: {
    frameworkName: 'NIST AI RMF',
    heroTitle: 'A Clear Path to NIST AI Risk Management Framework',
    heroDescription:
      'Build trust and accelerate business growth, securely. Tentacle streamlines NIST AI Risk Management Framework alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/ai-rmf-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.BLUE,
    sectionTitle1: 'What Is NIST AI Risk Management Framework?',
    sectionDescription1:
      'The NIST AI Risk Management Framework serves as optional guidance aimed at enhancing the capacity to integrate trustworthiness considerations into the design, creation, utilization, and assessment of AI products, services, and systems.',
    sectionTitle2: 'Get NIST AI RMF assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to AI RMF. Tentacle recommends key policies, processes, and procedures needed for AI RMF to help you streamline the assessment process.',
    section2IconName: IconNames.NISTAIRMF,
    sectionTitle3: 'NIST AI RMF Considerations',
    sectionTitle3a: 'What is the primary goal of NIST AI Risk Management Framework',
    sectionDescription3a:
      'The AI RMF aims to assist organizations in managing AI-related risks, promoting responsible AI development, and preserving individual rights. This voluntary and adaptable Framework is designed to be industry-neutral, accommodating organizations of all sizes and sectors.',
    sectionTitle3b: 'How does NIST AI RMF help validate security?',
    sectionDescription3b:
      'The AI RMF Core delivers results and tasks that facilitate discussions, comprehension, and efforts in handling AI risks and fostering the responsible development of reliable AI systems. These objectives are put into action through four key functions: Govern, Map, Measure, and Manage.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against NIST AI RMF?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 77 total controls within NIST AI RMF so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to NIST AI RMF?',
    sectionDescription4:
      "The Framework is created to empower both organizations and individuals, referred to as AI actors, with methods to enhance the reliability of AI systems. It also supports responsible practices throughout the AI system's lifecycle, as defined by the OECD, encompassing organizations and individuals involved in deploying or operating AI.",
    section4ImageUrl: 'assets/mocks/frameworks/nist-ai-card.svg',
    sectionTitle5: 'Harness the Security of NIST AI RMF with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your NIST AI RMF Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'Comprehensive Overview of NIST Artificial Intelligence Risk Management Framework',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'Artificial intelligence (AI) technologies are transforming society, industry, and the economy. However, they also present unique risks that require thoughtful management...',
        url: 'what-nist-ai-risk-management-framework',
      },
      {
        name: 'Leveraging the NIST AI RMF Playbook for Trustworthy AI',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'This comprehensive guide provides suggested actions aligned with the four core functions of the NIST AI RMF: Govern, Map, Measure, and Manage...',
        url: 'nist-ai-rmf-playbook',
      },
      {
        name: 'Real-World Use Cases of the NIST AI Risk Management Framework',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'As AI becomes more prevalent, organizations need robust governance frameworks to ensure these systems are trustworthy, ethical, and aligned with organizational values...',
        url: 'nist-ai-rmf-use-cases',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.NISTAI,
  },
  ftc: {
    frameworkName: 'FTC Safeguards Rule',
    heroTitle: 'A Clear Path to FTC Safeguards Rule',
    heroDescription:
      'Build trust and accelerate business growth, securely. Tentacle streamlines FTC Safeguards Rule alignment and risk assessments.',
    heroVideoUrl:
      'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/frameworks/ftc-landing.mp4',
    heroBackground: FrameworkHeroBackgrounds.ORANGE,
    sectionTitle1: 'What is FTC Safeguards Rule?',
    sectionDescription1:
      'The FTC Safeguards Rule is a regulation that requires financial institutions to develop, implement, and maintain a comprehensive information security program to protect customer information.',
    sectionTitle2: 'Get FTC Safeguards Rule assessment-ready fast with Tentacle',
    sectionDescription2:
      'Build your security program on Tentacle using controls mapped to FTC Safeguards Rule. Tentacle recommends key policies, processes, and procedures needed for FTC Safeguards Rule to help you streamline the assessment process.',
    section2IconName: IconNames.FTC,
    sectionTitle3: 'FTC Safeguards Rule Considerations',
    sectionTitle3a: 'What is the primary goal of FTC Safeguards Rule?',
    sectionDescription3a:
      'The primary goal of the FTC Safeguards Rule is to ensure financial institutions implement reasonable safeguards to protect the security, confidentiality, and integrity of customer information.',
    sectionTitle3b: 'How does FTC Safeguards Rule help validate security?',
    sectionDescription3b:
      'The FTC Safeguards Rule helps validate security by requiring financial institutions to conduct risk assessments, implement safeguards to control identified risks, regularly test and monitor effectiveness of safeguards, oversee service providers, and adjust their information security program based on results.',
    sectionTitle3c:
      'What is the level of effort needed to assess your security program against FTC Safeguards Rule?',
    sectionDescription3c:
      'Tentacle guides your organization through responding to the 48 total controls within FTC Safeguards Rule so you fully understand how your security program maps to the framework.',
    sectionTitle4: 'Who typically adheres to FTC Safeguards Rule?',
    sectionDescription4:
      'Financial institutions over which the Federal Trade Commission has jurisdiction, such as mortgage lenders, payday lenders, finance companies, credit counselors, and tax preparation firms, typically adhere to the FTC Safeguards Rule.',
    section4ImageUrl: 'assets/mocks/frameworks/ftc-card.svg',
    sectionTitle5: 'Harness the Security of FTC Safeguards Rule with Tentacle',
    sectionDescription5:
      'Get a Risk Rating as well as instant feedback of your FTC Safeguards Rule Content Performance.\n Easily identify and address gaps to scale your business securely.',
    relatedArticles: [
      {
        name: 'FTC Safeguards Rule: The Role and Opportunity for MSPs',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'The FTC Safeguards Rule requires financial institutions to have reasonable data security safeguards in place to protect the confidentiality and security of customer information...',
        url: 'msp-role-and-opportunity-ftc-safeguards-rule-compliance',
      },
      {
        name: 'FTC Safeguards Rule Checklist: How to Comply',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'A new “finders” provision also captures companies that connect consumers to financial products and services for a fee. If your organization deals with sensitive consumer financial information, it’s important to review the updated Safeguards Rule to ensure compliance...',
        url: 'ftc-safeguards-rule-checklist',
      },
      {
        name: 'The FTC Safeguards Rule: What Auto Dealers Need to Know to Stay Compliant',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
          'We’ll look at the core components of an information security program, as well as best practices for staying compliant under the new regulations. Whether you’re a small used car lot or a large auto group, you’ll learn key steps to take now...',
        url: 'ftc-safeguards-rule-for-auto-dealerships',
      },
    ],
    metadata: RouteMetadata.FRAMEWORKS.FTC,
  },
};
