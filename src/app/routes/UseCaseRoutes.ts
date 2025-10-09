export const USECASES_ROUTES = {
  USE_CASE_SPOTLIGHT: {
    title: 'Use Cases',
    path: 'use-cases/:id'
  },
  BUILD_MANAGE: {
    title: 'Build & Manage A Program',
    path: 'use-cases/build-information-security-program',
    image: '',
    description: '',
  },
  RESPOND_ASSESSMENTS: {
    title: 'Respond to Assessments',
    path: 'use-cases/security-assessment-and-audit-readiness',
    image: '',
    description: '',
  },
  CONDUCT_ASSESSMENTS: {
    title: 'Third Party Risk Management',
    path: 'use-cases/third-party-risk-management',
    image: '',
    description: '',
  },
  MANAGED_SERVICES: {
    title: 'Support Managed Services',
    path: 'use-cases/software-for-managed-service-providers',
    image: '',
    description: '',
  },
};

export const USECASE_NAVBAR_DROPDOWN = {
  title: 'Use Cases',
  listRoutes: [
    USECASES_ROUTES.BUILD_MANAGE,
    USECASES_ROUTES.RESPOND_ASSESSMENTS,
    USECASES_ROUTES.CONDUCT_ASSESSMENTS,
    USECASES_ROUTES.MANAGED_SERVICES,
  ],
};
