import { RouteMetadata } from "@routes/RouteMetadata";
import { USECASES_ROUTES } from "@routes/UseCaseRoutes";
import { IconNames } from "@assets/icons";

type UseCaseMetadata = {
  canonicalPath: string;
  title: string;
  fixedTags: Object[];
  dynamicTags: Object[];
  jsonLD: null;
};

type RelatedArticle = {
  name: string;
  author: string;
  category: string;
  preview: string;
  url: string;
};

export type UseCaseContentType = {
  useCasePath: string;
  heroTitle: string;
  heroDescription: string;
  heroImage?: string;
  heroVideo?: string;
  useCaseFocus?: {
    title: string;
    features: {
      iconName: string;
      title: string;
      description: string;
    }[];
  };
  sectionTitle1: string;
  sectionDescription1: string;
  sectionImage1: string;
  sectionTitle2: string;
  sectionDescription2: string;
  sectionImage2: string;
  sectionTitle3: string;
  sectionDescription3: string;
  sectionImage3: string;
  usefulFeatures: {
    sectionTitle: string;
    features: {
      iconName: string;
      title: string;
      description: string;
    }[];
  };
  conversionText: string;
  relatedArticles?: RelatedArticle[];
  metadata: UseCaseMetadata;
};

export const UseCasePathMap = {
  [USECASES_ROUTES.BUILD_MANAGE.path]: 'buildManage',
  [USECASES_ROUTES.RESPOND_ASSESSMENTS.path]: 'respondAssessments',
  [USECASES_ROUTES.CONDUCT_ASSESSMENTS.path]: 'conductAssessments',
  [USECASES_ROUTES.MANAGED_SERVICES.path]: 'managedServices',
};

interface UseCaseContentInterface {
  buildManage: {
    useCasePath: string;
    heroTitle: string;
    heroDescription: string;
    heroImage: string;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionImage1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    sectionImage2: string;
    sectionTitle3: string;
    sectionDescription3: string;
    sectionImage3: string;
    usefulFeatures: {
      sectionTitle: string;
      features: {
        iconName: string;
        title: string;
        description: string;
      }[];
    };
    relatedArticles: RelatedArticle[];
    conversionText: string;
    metadata: UseCaseMetadata;
  };
  respondAssessments: {
    useCasePath: string;
    heroTitle: string;
    heroDescription: string;
    heroImage: string;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionImage1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    sectionImage2: string;
    sectionTitle3: string;
    sectionDescription3: string;
    sectionImage3: string;
    usefulFeatures: {
      sectionTitle: string;
      features: {
        iconName: string;
        title: string;
        description: string;
      }[];
    };
    relatedArticles: RelatedArticle[];
    conversionText: string;
    metadata: UseCaseMetadata;
  };
  conductAssessments: {
    useCasePath: string;
    heroTitle: string;
    heroDescription: string;
    heroImage: string;
    sectionTitle1: string;
    sectionDescription1: string;
    sectionImage1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    sectionImage2: string;
    sectionTitle3: string;
    sectionDescription3: string;
    sectionImage3: string;
    usefulFeatures: {
      sectionTitle: string;
      features: {
        iconName: string;
        title: string;
        description: string;
      }[];
    };
    relatedArticles: RelatedArticle[];
    conversionText: string;
    metadata: UseCaseMetadata;
  };
  managedServices: {
    useCasePath: string;
    heroTitle: string;
    heroDescription: string;
    heroVideo: string;
    useCaseFocus?: {
      title: string;
      features: {
        iconName: string;
        title: string;
        description: string;
      }[];
    };
    sectionTitle1: string;
    sectionDescription1: string;
    sectionImage1: string;
    sectionTitle2: string;
    sectionDescription2: string;
    sectionImage2: string;
    sectionTitle3: string;
    sectionDescription3: string;
    sectionImage3: string;
    usefulFeatures: {
      sectionTitle: string;
      features: {
        iconName: string;
        title: string;
        description: string;
      }[];
    };
    relatedArticles: RelatedArticle[];
    conversionText: string;
    metadata: UseCaseMetadata;
  };
}

export const UseCasesContent: UseCaseContentInterface = {
  buildManage: {
    useCasePath: USECASES_ROUTES.BUILD_MANAGE.path,
    heroTitle:
      "Quickly Build and Manage An Entire Security Program That's As Unique As Your Organization",
    heroDescription:
      "Eliminate the guesswork. Tentacle makes it simple to develop a trusted program tailored to your organization's specific requirements in less time.",
    heroImage: 'assets/mocks/useCases/build-hero.svg',
    sectionTitle1: 'Save Time and Effort By \nLeveraging Existing Security Responses',
    sectionDescription1:
      'Import your existing security responses from various sources to map to security frameworks and quickly establish a baseline for your security program. \n\n Easily migrate program information from anywhere and gain valuable insights with the added ability to get a risk score through the quick assessment.',
    sectionImage1: 'assets/mocks/useCases/aiControlMappingGif.gif',
    sectionTitle2: 'Create InfoSec Policy Docs Effortlessly',
    sectionDescription2:
      'With Dynamic Documentation, easily create comprehensive and customized InfoSec policy documents generated from the responses to controls within Tentacle.',
    sectionImage2: 'assets/mocks/useCases/dynamic-document.png',
    sectionTitle3: 'Centralize Security Details\n and Documentation',
    sectionDescription3:
      'Centralize and manage policies, procedures, and security responses in one place to ensure consistency and access control.',
    sectionImage3: 'assets/mocks/useCases/centralize-security.mov',
    usefulFeatures: {
      sectionTitle: 'Development & Management Features',
      features: [
        {
          iconName: '',
          title: 'Control Mapping',
          description: 'Import existing security responses to quickly map to security controls and fill out security reviews.',
        },
        {
          iconName: '',
          title: 'Dynamic Documentation',
          description: 'Simplify the creation of InfoSec policy documents with an automated feature that takes care of the heavy lifting.',
        },
        {
          iconName: '',
          title: 'Frameworks',
          description: 'All question blocks are mapped to the Tentacle index of industry-accepted Security Frameworks',
        },
        {
          iconName: '',
          title: 'Smart Recommendations',
          description: 'Intelligent recommendations that assist in the process of building a comprehensive information security program.',
        },
        {
          iconName: '',
          title: 'Risk Rating',
          description: 'Overall measurement that considers both the Operational Risk and Threat Profile of your security program.',
        },
      ],
    },
    relatedArticles: [
      {
        name: 'Building an Effective Information Security Program: The Ultimate Guide',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'This guide breaks down the key components of building an effective information security program in simple, actionable steps...',
        url: 'building-infosec-program',
      },
      {
        name: 'The Complete Guide to Developing an Information Security Policy',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'This comprehensive document outlines rules, guidelines, and procedures for protecting sensitive data and technology infrastructure...',
        url: 'information-security-policy',
      },
      {
        name: 'Navigating the Foundations of Information Security Management',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'Information security management is the process of protecting an organization\'s data and assets against potential threats to ensure confidentiality, integrity, and availability...',
        url: 'what-is-information-security-management',
      },
    ],
    conversionText: 'Everything you need to build and manage an Information Security program',
    metadata: RouteMetadata.BUILD_MANAGE,
  },
  respondAssessments: {
    useCasePath: USECASES_ROUTES.RESPOND_ASSESSMENTS.path,
    heroTitle:
      "Stay Ahead by Prioritizing\n Security Assessment, Audit\n and Compliance Readiness",
    heroDescription:
      "Eliminate redundancy. Tentacle automates security reviews, streamlines internal assessments, and provides key insights to  ensure readiness.",
    heroImage: 'assets/mocks/useCases/response-hero.svg',
    sectionTitle1: 'Get Security Assessment, Audit,\n and Compliance Ready Fast',
    sectionDescription1:
      'Quickly map and align your security program with the necessary industry frameworks or standards. Then, find and remediate any gaps within your security program through Tentacle with internal assessments.',
    sectionImage1: 'assets/mocks/useCases/cmmc-card.png',
    sectionTitle2: 'Minimize Redundancy and\n Respond to Assessments Faster',
    sectionDescription2:
      'Respond to multiple security assessments with your centralized security responses or proactively share your security program summary to avoid security assessments altogether.',
    sectionImage2: 'assets/mocks/useCases/share-access.gif',
    sectionTitle3: 'Connect with Auditors to Gain \nNecessary Compliance Certifications',
    sectionDescription3:
      'When you’re ready, connect with Tentacle partnered security and compliance leaders to obtain required compliance certifications at an incentivized rate.',
    sectionImage3: 'assets/mocks/useCases/partners.png',
    usefulFeatures: {
      sectionTitle: 'Security Response & Readiness Features',
      features: [
        {
          iconName: '',
          title: 'Projects',
          description: 'Manage multiple differentiated programs by creating a shareable Project for each business unit, product, office, or organization.',
        },
        {
          iconName: '',
          title: 'Framework Mapped Questions',
          description: 'Capture your responses one time and share with others. No more spreadsheets.',
        },
        {
          iconName: '',
          title: 'Frameworks',
          description: 'All question blocks are mapped to the Tentacle index of industry-accepted Security Frameworks.',
        },
        {
          iconName: '',
          title: 'Documentation',
          description: 'Manage policies, procedures, plans, diagrams in one place. Link your documents directly to responses.',
        },
        {
          iconName: '',
          title: 'Control Mapping',
          description: 'Import existing security responses to quickly map to security controls and fill out security reviews.',
        },
        {
          iconName: '',
          title: 'Integrations',
          description: 'Eliminate duplicate efforts by integrating with the tools you already use like Jira.',
        },
      ],
    },
    relatedArticles: [
      {
        name: 'The Essential Guide to Audit Readiness Assessment',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'While audits can seem daunting, being audit-ready is achievable with the right preparation and tools. This guide will walk through best practices for audit readiness assessment...',
        url: 'audit-readiness-assessment',
      },
      {
        name: 'Automated Security Risk Assessments 101: Your All-In-One Guide',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'An automated security risk assessment utilizes software tools and algorithms instead of manual processes to identify, analyze and evaluate potential security threats and vulnerabilities...',
        url: 'automated-security-risk-assessments',
      },
      {
        name: 'Streamline Your Cybersecurity Compliance Process in 5 Steps',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'Follow these best practices to continuously monitor compliance, quickly remediate gaps, eliminate redundancy in assessments and auditing, while keeping key stakeholders informed...',
        url: 'streamline-cybersecurity-compliance',
      },
    ],
    conversionText: 'Everything you need to get audit and assessment ready',
    metadata: RouteMetadata.RESPOND_ASSESSMENTS,
  },
  conductAssessments: {
    useCasePath: USECASES_ROUTES.CONDUCT_ASSESSMENTS.path,
    heroTitle:
      "Move Beyond Momentary Assessments For Real-Time Visibility Into Your 3rd Party Ecosystem",
    heroDescription:
      "Eliminate blind spots. With evolving security requirements, due diligence is not a one-time event. Tentacle helps you stay up-to-date with ongoing changes.",
    heroImage: 'assets/mocks/useCases/conduct-hero.svg',
    sectionTitle1: 'Eliminate Gaps in Visibility with\n a Connected Third Party Ecosystem',
    sectionDescription1:
      'Stay connected to your third-party ecosystem to maintain real-time visibility and gain ongoing insights into your partners\' security posture.',
    sectionImage1: 'assets/mocks/useCases/connected-party.png',
    sectionTitle2: 'Security Assessments \nTailored to Your Requirements',
    sectionDescription2:
      'Launch industry-standard security assessments created by experts in one-click. Or, create your own customized templates and make sure partners meet your specific security requirements.',
    sectionImage2: 'assets/mocks/useCases/assessments-templates.png',
    sectionTitle3: 'Centralize Risk Management for Better Control',
    sectionDescription3:
      'Track and manage all your third parties in one place with Tentacle, reducing the complexity of vendor relationship management and saving valuable time. Benefit from expanded control, centralized management, and automated analysis.',
    sectionImage3: 'assets/mocks/useCases/outgoing-assessments.jpg',
    usefulFeatures: {
      sectionTitle: 'Third Party Risk Management Features',
      features: [
        {
          iconName: '',
          title: 'Connections',
          description: 'Connect with vendors and partners to proactively share your Projects.',
        },
        {
          iconName: '',
          title: 'Frameworks',
          description: 'All question blocks are mapped to the Tentacle index of industry-accepted Security Frameworks.',
        },
        {
          iconName: '',
          title: 'Risk Rating',
          description: 'Overall measurement that considers both the Operational Risk of your vendor\'s program and Threat Profile.',
        },
        {
          iconName: '',
          title: 'Assessment Templates',
          description: 'Lose the spreadsheets and configure individualized assessment templates to use again and again.',
        },
        {
          iconName: '',
          title: 'Project Insights',
          description: 'Gain comprehensive insights into your partners\' risk evaluation, program details, and content performance levels at a glance.',
        },
        {
          iconName: '',
          title: 'Risk Register',
          description: 'Get a clear picture of the risk impact from partners, enabling informed risk management decisions.',
        },
      ],
    },
    relatedArticles: [
      {
        name: 'Understanding Third-Party Risk: A Guide for Security Teams',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'Third-party risk refers to any cybersecurity, privacy, or regulatory exposure originating from outside vendors that have access to your systems and data...',
        url: 'understanding-third-party-risk',
      },
      {
        name: 'Third-Party Due Diligence: Managing Risk in the Extended Business Network',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'With digital transformation radically expanding business networks, third-party due diligence has never been more critical for managing enterprise risk...',
        url: 'third-party-due-diligence',
      },
      {
        name: 'Strengthening Third Party Risk Management for Fintech Partners',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'In this post, we\'ll explore in-depth best practices for financial institutions to effectively oversee risks when engaging fintech partners...',
        url: 'fintech-third-party-risk-management',
      },
    ],
    conversionText: 'Everything you need to assess and manage your third party ecosystem',
    metadata: RouteMetadata.CONDUCT_ASSESSMENTS,
  },
  managedServices: {
    useCasePath: USECASES_ROUTES.MANAGED_SERVICES.path,
    heroTitle:
      "Maximize security services\n and enhance your tech stack\n with Tentacle",
    heroDescription:
      "Eliminate barriers to collaboration and growth. Leverage Tentacle to uncover opportunities for clients and provide tailored services.",
    heroVideo: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/video/site-content/msp-hero.mp4',
    useCaseFocus: {
      title: 'Become a Partner',
      features: [
        {
          iconName: IconNames.LAYERS,
          title: 'Expand Service Capabilities',
          description: 'A meaningful addition to the overall technology stack; contributing to the growth and quality of the service offering',
        },
        {
          iconName: IconNames.SHOPPING_BAG,
          title: 'Increase Billable Opportunities',
          description: 'Purposeful features designed to compliment existing services, create pathways for new offerings, and maximize resources',
        },
        {
          iconName: IconNames.SYNC,
          title: 'Improve Retention',
          description: 'Easily accessible and intuitive, with broad and ongoing benefit; technology to empower long-term engagements',
        },
      ],
    },
    sectionTitle1: 'Centralize Client Management\n and Spot Opportunities with Ease',
    sectionDescription1:
      'Easily assess prospects’ or clients\' security posture, gain valuable insights into their InfoSec environment, and identify areas to propose solutions.',
    sectionImage1: 'assets/mocks/useCases/risk-preview.mov',
    sectionTitle2: 'Compliance-as-a-Service,\n Streamlined and Spreadsheet Free',
    sectionDescription2:
      'Improve your clients\' security program by addressing gaps and implementing tailored solutions through Tentacle. Leverage baseline recommendations, automated policy generation, and build upon them for enhanced security.',
    sectionImage2: 'assets/mocks/useCases/recommendations.png',
    sectionTitle3: 'Scalable Options\n For Managed Service Providers',
    sectionDescription3:
      'Tentacle offers flexible subscription plans to meet the diverse business needs of IT service providers. Utilize robust tools to securely govern compliance for multi-client management, with no limitations on domains, users, or projects under management.',
    sectionImage3: 'assets/mocks/useCases/workspace.png',
    usefulFeatures: {
      sectionTitle: 'Managed Services Features',
      features: [
        {
          iconName: '',
          title: 'Projects',
          description: 'A business unit, product, office, or organization–create a shareable Project for each.',
        },
        {
          iconName: '',
          title: 'Question Blocks',
          description: 'Capture your responses one time and share with others. No more spreadsheets.',
        },
        {
          iconName: '',
          title: 'Frameworks',
          description: 'All question blocks are mapped to the Tentacle index of industry-accepted Security Frameworks.',
        },
        {
          iconName: '',
          title: 'Documentation',
          description: 'Manage policies, procedures, plans, diagrams in one place. Link your documents directly to responses.',
        },
        {
          iconName: '',
          title: 'Control Mapping',
          description: 'Import existing security responses to quickly map to security controls and fill out security reviews.',
        },
        {
          iconName: '',
          title: 'Dynamic Documentation',
          description: 'Simplify the creation of InfoSec policy documents with an automated feature that takes care of the heavy lifting.',
        },
        {
          iconName: '',
          title: 'Risk Rating',
          description: 'Overall measurement that considers both the Operational Risk and Threat Profile of client’s security program.',
        },
        {
          iconName: '',
          title: 'Security Assessments',
          description: 'Flexible security assessments: choose between direct client submission or interview-style assessments.',
        },
        {
          iconName: '',
          title: 'Multi-Domain Support',
          description: 'Manage acceptable domains and user roles with Multi-Domain Support, enabling easy collaboration.',
        },
      ],
    },
    relatedArticles: [
      {
        name: 'Scale Your MSP with Compliance as a Service (CaaS)',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'CaaS is driving growth in the MSP market by meeting rapidly changing client demands and expectations for comprehensive services from a single provider...',
        url: 'scale-your-msp-with-compliance-as-a-service-caas',
      },
      {
        name: 'Comprehensive Cybersecurity Best Practices for Managed Service Providers (MSPs)',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'As cyber threats grow more advanced and regulatory obligations more complex, MSPs must implement robust security practices to safeguard operations...',
        url: 'cybersecurity-best-practices-for-managed-service-providers-msps',
      },
      {
        name: 'How MSPs Can Leverage AI',
        author: 'Omar Ijaz',
        category: 'Security',
        preview:
        'This blog explores how AI is transforming the managed services industry and the tangible benefits MSPs stand to gain...',
        url: 'ai-for-msps',
      },
    ],
    conversionText: 'Everything you need to support managed services and deliver impactful results',
    metadata: RouteMetadata.MANAGED_SERVICES,
  },
};
