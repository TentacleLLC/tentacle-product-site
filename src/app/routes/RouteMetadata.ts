import { RouteList } from './RouteConfig';

export const RouteMetadata = {
  INITIAL_DATA: {
    canonicalPath: null,
    title: 'Tentacle',
    fixedTags: [
      {
        name: 'keywords',
        content:
          'information security management, IT security, vendor security, information security policy'
      },
      { name: 'robots', content: 'index, follow' },
      { name: 'date', content: '2020-8-1', scheme: 'YYYY-MM-DD' },
      { charset: 'UTF-8' },
      {
        name: 'description',
        content:
          'Tentacle provides a new way to manage your information security posture both internally and with your vendors.'
      }
    ],
    dynamicTags: [],
    jsonLD: null
  },
  HOME: {
    canonicalPath: RouteList.HOME.path,
    title: 'Tentacle: Information Security Management Platform',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'Tentacle builds tools that streamline and simplify your information security program so you can focus on growth. Take control and get started today.'
      }
    ],
    jsonLD: `
      { "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Tentacle",
      "legalName" : "Tentacle LLC",
      "url": "https://tentacle.co",
      "logo": "https://tentacle.co/assets/icons/imageTenIcon2x.png",
      "foundingDate": "2020",
      "founders": [{
      "@type": "Person",
      "name": "Matthew Combs"
      }],
      "address": {
      "@type": "PostalAddress",
      "addressLocality": "Plano",
      "addressRegion": "TX",
      "addressCountry": "USA"
      },
      "sameAs": [
      "https://www.linkedin.com/company/tentacle-llc",
      "https://www.facebook.com/TentacleCompany/",
      "https://twitter.com/tentaclecompany",
      "https://www.youtube.com/channel/UCxoe3rzgyABq-AakkowT1TA"
      ]}
    `
  },
  WORK: {
    canonicalPath: RouteList.WORK.path,
    title: 'Tentacle Careers | Work With Us',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'See the latest career openings at Tentacle. We are looking for self starters, who are committed to equality, to shape the future of Tentacle'
      }
    ],
    jsonLD: null
  },
  JOB_POST: {
    canonicalPath: RouteList.WORK.path,
    title: 'Tentacle Careers | Work With Us',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'See the latest career openings at Tentacle. We are looking for self starters, who are committed to equality, to shape the future of Tentacle'
      }
    ],
    jsonLD: null
  },
  ABOUT_US: {
    canonicalPath: RouteList.ABOUT_US.path,
    title: 'About Us | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'Learn more about our mission, our team, and our partners.'
      }
    ],
    jsonLD: null
  },
  WELCOME: {
    canonicalPath: null,
    title: 'Welcome to Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: 'A little thanks from us.'
      },
      {
        name: 'robots',
        content: 'noindex,nofollow'
      }
    ],
    jsonLD: null
  },
  BLOG: {
    canonicalPath: RouteList.BLOG.path,
    title: 'Tentacle Blog | Information Security Resources & Tips',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          "Read Tentacle's information security, third-party risk, and vendor risk management blog to improve your security posture, information security program, and more."
      }
    ],
    jsonLD: null
  },
  BLOG_POST: {
    canonicalPath: RouteList.BLOG.path,
    title: 'Tentacle Blog | Information Security Resources & Tips',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          "Read Tentacle's information security, third-party risk, and vendor risk management blog to improve your security posture, information security program, and more."
      }
    ],
    jsonLD: null
  },
  PRESS: {
    canonicalPath: RouteList.PRESS.path,
    title: 'Tentacle Press | View Releases',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          "View Articles and Press Releases for Tentacles' Information Security Tools and Services."
      }
    ],
    jsonLD: null
  },
  GUIDES: {
    canonicalPath: RouteList.GUIDES.path,
    title: 'Tentacle Guides | InfoSec Information & Resources',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          "Tentacle resources to provide more information on InfoSec topics and best practices."
      }
    ],
    jsonLD: null
  },
  CONTACT: {
    canonicalPath: RouteList.CONTACT.path,
    title: 'Contact Us | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'Find contact information to get in touch with Tentacle about any information regarding our product, resources, and tools.'
      }
    ],
    jsonLD: null
  },
  COOKIES: {
    canonicalPath: RouteList.COOKIES.path,
    title: 'Cookie Policy | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'Tentacle and our analytics or service providers use cookies to helps us make improvements and gives you the best possible browsing experience.'
      }
    ],
    jsonLD: null
  },
  PRIVACY: {
    canonicalPath: RouteList.PRIVACY.path,
    title: 'Privacy Policy | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'Here is a quick overview of how we use and protect your data and respect your privacy. For the full details, you can read our full privacy policy.'
      }
    ],
    jsonLD: null
  },
  TERMS: {
    canonicalPath: RouteList.TERMS.path,
    title: 'Terms of Service | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content:
          'The Terms of Service (“Terms”) outlines the agreement between You and Tentacle. Read our Terms of Service for full details.'
      }
    ],
    jsonLD: null
  },
  CONTENT_MANAGEMENT: {
    canonicalPath: null,
    title: 'Information Security Management | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: 'Discover how Tentacle helps manage your InfoSec program by centralizing your security responses, documentation, and mapping your program to major frameworks.'
      }
    ],
    jsonLD: null
  },
  ASSESSMENTS: {
    canonicalPath: null,
    title: 'Third Party Risk Assessments | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: 'Assess your partners’ security posture to ensure they meet your InfoSec standards. Tentacle helps streamline risk assessments with time-saving features.'
      }
    ],
    jsonLD: null
  },
  RISK_EVALUATION: {
    canonicalPath: null,
    title: 'Risk Evaluation | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: 'Measure Security Risk for your organizations or 3rd Party Partners that you assess using Tentacle Standard Assessments'
      }
    ],
    jsonLD: null
  },
  FRAMEWORKS: {
    DIRECTORY: {
      canonicalPath: RouteList.FRAMEWORKS_DIRECTORY.path,
      title: 'Security Frameworks | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your program to the most important security frameworks. Easily identify and address gaps to scale your business securely.'
        }
      ],
      jsonLD: null
    },
    ISO: {
      canonicalPath: RouteList.ISO.path,
      title: 'ISO 27001: Get ISO 27001 assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to ISO 27001. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/iso-og.png',
        }
      ],
      jsonLD: null
    },
    GDPR: {
      canonicalPath: RouteList.GDPR.path,
      title: 'GDPR: Get GDPR assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to GDPR. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/gdpr-og.png',
        }
      ],
      jsonLD: null
    },
    GITC: {
      canonicalPath: RouteList.GITC.path,
      title: 'GITC: Get GITC assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to GITC. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/gitc-og.png',
        }
      ],
      jsonLD: null
    },
    CIS: {
      canonicalPath: RouteList.CIS.path,
      title: 'CIS: Get CIS assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to CIS. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://s3.console.aws.amazon.com/s3/object/tentacle-static-hosting?region=us-east-2&prefix=images/cis-og.png',
        }
      ],
      jsonLD: null
    },
    PCI4: {
      canonicalPath: RouteList.PCI4.path,
      title: 'PCI 4.0: Get PCI 4.0 assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to PCI 4.0. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/pci-4-og.png',
        }
      ],
      jsonLD: null
    },
    PCIDSS: {
      canonicalPath: RouteList.PCIDSS.path,
      title: 'PCI DSS: Get PCI DSS assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to PCI DSS. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/pci-og.png',
        }
      ],
      jsonLD: null
    },
    NIST: {
      canonicalPath: RouteList.NIST.path,
      title: 'NIST 800-53: Get NIST 800-53 assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to NIST 800-53. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://s3.console.aws.amazon.com/s3/object/tentacle-static-hosting?region=us-east-2&prefix=images/nist-800-og.png',
        }
      ],
      jsonLD: null
    },
    NISTCSF: {
      canonicalPath: RouteList.NISTCSF.path,
      title: 'NIST CSF: Get NIST CSF assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to NIST CSF. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/nist-csf-og.png',
        }
      ],
      jsonLD: null
    },
    HIPAA: {
      canonicalPath: RouteList.HIPAA.path,
      title: 'HIPAA: Get HIPAA assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to HIPAA. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/hipaa-og.png',
        }
      ],
      jsonLD: null
    },
    SOC2: {
      canonicalPath: RouteList.SOC2.path,
      title: 'SOC 2: Get SOC 2 assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to SOC 2. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/soc-og.png',
        }
      ],
      jsonLD: null
    },
    NIST171: {
      canonicalPath: RouteList.NIST171.path,
      title: 'NIST 171: Get NIST 171 assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to NIST 171. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/nist-171-og.png',
        }
      ],
      jsonLD: null
    },
    CMMC: {
      canonicalPath: RouteList.CMMC.path,
      title: 'CMMC: Get CMMC assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to CMMC. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/cmmc-og.png',
        }
      ],
      jsonLD: null
    },
    NISTAI: {
      canonicalPath: RouteList.NISTAI.path,
      title: 'NIST AI RMF: Get NIST AI RMF assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to NIST AI RMF. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/ai-rmf-og.png',
        }
      ],
      jsonLD: null
    },
    FTC: {
      canonicalPath: RouteList.FTC.path,
      title: 'FTC Safeguards Rule: Get FTC assessment-ready fast | Tentacle',
      fixedTags: [],
      dynamicTags: [
        {
          name: 'description',
          content: 'Tentacle maps your security program to FTC Safeguards Rule. Easily identify and address gaps to scale your business securely.'
        },
        {
          property: 'og:image',
          content: 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/ftc-og.png',
        }
      ],
      jsonLD: null
    },
  },
  RESOURCES: {
    canonicalPath: null,
    title: 'Resources For Major Security Frameworks | Tentacle Resources',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Read Tentacle's resources on major IT security frameworks that include standards, guidelines, and best practices to manage information security risks.`
      }
    ],
    jsonLD: null
  },
  TERMS_AND_DEFS: {
    canonicalPath: RouteList.TERMS_AND_DEFS.path,
    title: 'Security Related Terms | Tentacle Resources',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `These security terms and definitions are linked to security controls and questions within the Tentacle app.`
      }
    ],
    jsonLD: null
  },
  GDPR: {
    canonicalPath: RouteList.GDPR_LIBRARY.path,
    title: 'Resources For Major Security Frameworks | Tentacle Resources',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Read Tentacle's resources on major IT security frameworks that include standards, guidelines, and best practices to manage information security risks.`
      },
      {
        name: 'robots',
        content: 'noindex,nofollow'
      }
    ],
    jsonLD: null
  },
  FREQUENTLY_ASKED: {
    canonicalPath: null,
    title: 'Tentacle | Frequently Asked Questions',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `High level support topics for the Tentacle CMS.`
      }
    ],
    jsonLD: null
  },
  DEDICATED_LANDING: {
    canonicalPath: null,
    title: 'Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Get started with Tentacle today.`
      },
      {
        name: 'robots',
        content: 'noindex,nofollow'
      }
    ],
    jsonLD: null
  },
  APP_FEEDBACK: {
    canonicalPath: null,
    title: 'Tentacle | Feedback Survey',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Fill out our survey.`
      },
      {
        name: 'robots',
        content: 'noindex,nofollow'
      }
    ],
    jsonLD: null
  },
  VIDEO: {
    canonicalPath: null,
    title: 'Tentacle | Video',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Learn more about Tentacle.`
      },
      {
        name: 'robots',
        content: 'noindex,nofollow'
      }
    ],
    jsonLD: null
  },
  SCHEDULE_DEMO: {
    canonicalPath: RouteList.SCHEDULE_DEMO.path,
    title: 'Schedule a Demo | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Learn more about Tentacle through a short product demo.`
      },
    ],
    jsonLD: null
  },
  CASE_STUDIES: {
    canonicalPath: RouteList.CASE_STUDIES.path,
    title: 'Customer Case Studies | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `See how Security teams use Tentacle to strengthen their security program, expedite audit readiness, and manage vendor security.`
      },
    ],
    jsonLD: null
  },
  BUILD_MANAGE: {
    canonicalPath: RouteList.BUILD_MANAGE.path,
    title: 'Build & Manage A Trusted Security Program | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Quickly build and manage a trusted security program that’s as unique as your organization. Establish a proactive security posture with Tentacle.`
      },
    ],
    jsonLD: null
  },
  RESPOND_ASSESSMENTS: {
    canonicalPath: RouteList.RESPOND_ASSESSMENTS.path,
    title: 'Security Assessment, Audit, & Compliance Readiness | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Tentacle simplifies the process of automating security reviews, streamlining assessments, and ensuring readiness, saving time and resources.`
      },
    ],
    jsonLD: null
  },
  CONDUCT_ASSESSMENTS: {
    canonicalPath: RouteList.CONDUCT_ASSESSMENTS.path,
    title: 'Third Party Risk Management With Real-Time Insights | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Manage third party risk effectively with Tentacle's real-time insights. Gain visibility, mitigate risks, and safeguard your business confidently.`
      },
    ],
    jsonLD: null
  },
  MANAGED_SERVICES: {
    canonicalPath: RouteList.MANAGED_SERVICES.path,
    title: 'Enhance Client Experience With Collaborative Tech | Tentacle',
    fixedTags: [],
    dynamicTags: [
      {
        name: 'description',
        content: `Tentacle empowers Managed Service Providers (MSPs) to uncover client opportunities and deliver tailored services that drive winning results.`
      },
    ],
    jsonLD: null
  },
};
