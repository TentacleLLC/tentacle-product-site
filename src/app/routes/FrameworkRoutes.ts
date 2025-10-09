export const FRAMEWORK_ROUTES = {
  FRAMEWORK_SPOTLIGHT: {
    title: 'Frameworks',
    path: 'frameworks/:id'
  },
  FRAMEWORKS_DIRECTORY: {
    title: 'Supported Security Frameworks',
    path: 'frameworks'
  },
  ISO: {
    title: 'ISO 27001',
    path: 'frameworks/iso27001-assessment'
  },
  GITC: {
    title: 'GITC',
    path: 'frameworks/gitc-assessment'
  },
  CIS: {
    title: 'CIS',
    path: 'frameworks/cis-assessment'
  },
  PCIDSS: {
    title: 'PCI DSS',
    path: 'frameworks/pcidss-assessment'
  },
  NIST: {
    title: 'NIST 800-53',
    path: 'frameworks/nist80053-assessment'
  },
  GDPR: {
    title: 'GDPR',
    path: 'frameworks/gdpr-assessment'
  },
  NISTCSF: {
    title: 'NIST CSF',
    path: 'frameworks/nistcsf-assessment'
  },
  HIPAA: {
    title: 'HIPAA',
    path: 'frameworks/hipaa-assessment'
  },
  SOC2: {
    title: 'SOC 2',
    path: 'frameworks/soc2-assessment'
  },
  NIST171: {
    title: 'NIST 171',
    path: 'frameworks/nist171-assessment'
  },
  NISTAI: {
    title: 'NIST AI RMF',
    path: 'frameworks/nistairmf-assessment'
  },
  CMMC: {
    title: 'CMMC',
    path: 'frameworks/cmmc-assessment'
  },
  FTC: {
    title: 'FTC',
    path: 'frameworks/ftc-safeguards-rule-assessment'
  },
  PCI4: {
    title: 'PCI 4.0',
    path: 'frameworks/pci4-assessment'
  },
};

export const FRAMEWORK_NAVBAR_DROPDOWN = {
  title: FRAMEWORK_ROUTES.FRAMEWORK_SPOTLIGHT.title,
  listRoutes: [
    FRAMEWORK_ROUTES.ISO,
    FRAMEWORK_ROUTES.PCI4,
    FRAMEWORK_ROUTES.NISTAI,
    FRAMEWORK_ROUTES.HIPAA,
    FRAMEWORK_ROUTES.CIS,
    FRAMEWORK_ROUTES.NIST,
    FRAMEWORK_ROUTES.FTC,
    FRAMEWORK_ROUTES.SOC2,
    {
      title: 'All Frameworks',
      path: FRAMEWORK_ROUTES.FRAMEWORKS_DIRECTORY.path,
    },
  ],
};
