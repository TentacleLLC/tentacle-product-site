export const PRODUCT_ROUTES = {
  CONTENT_MANAGEMENT: {
    title: 'InfoSec Content & Documents',
    path: 'features/info-sec-content-management',
  },
  PRODUCT_ASSESSMENTS: {
    title: '3rd Party Assessment',
    path: 'features/info-sec-assessments',
  },
  CONNECTIONS: {
    title: 'Connections',
    path: 'connections-for-infosec-visibility',
  },
  SUMMARY: {
    title: 'Security Program Summary',
    path: 'security-program-summary',
  },
  AUTOMATION: {
    title: 'Powered By AI & Automation',
    path: 'tentacle-ai-automation',
  },
  RISK_EVALUATION: {
    title: 'Risk Scoring & Evaluation',
    path: 'features/risk-evaluation',
  },
};

export const PRODUCT_NAVBAR_DROPDOWN = {
  title: 'Product',
  listRoutes: [
    PRODUCT_ROUTES.CONTENT_MANAGEMENT,
    PRODUCT_ROUTES.PRODUCT_ASSESSMENTS,
    PRODUCT_ROUTES.RISK_EVALUATION,
  ],
};
