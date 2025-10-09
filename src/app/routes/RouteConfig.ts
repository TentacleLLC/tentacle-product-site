import { COMPANY_NAVBAR_DROPDOWN, COMPANY_ROUTES } from './CompanyRoutes';
import { PRODUCT_NAVBAR_DROPDOWN, PRODUCT_ROUTES } from './ProductRoutes';
import { FRAMEWORK_NAVBAR_DROPDOWN, FRAMEWORK_ROUTES } from './FrameworkRoutes';
import { USECASE_NAVBAR_DROPDOWN, USECASES_ROUTES} from './UseCaseRoutes';
import { RESOURCES_NAVBAR_DROPDOWN, RESOURCES_ROUTES } from './ResourceRoutes';
import POLICY_ROUTES from './PolicyRoutes';

const RouteList = {
  HOME: {
    title: 'What We Do',
    path: '',
  },
  ...PRODUCT_ROUTES,
  ...FRAMEWORK_ROUTES,
  ...COMPANY_ROUTES,
  ...USECASES_ROUTES,
  ...RESOURCES_ROUTES,
  ...POLICY_ROUTES,
  CONTACT: {
    title: 'Contact Us',
    path: 'contact',
  },
  WELCOME: {
    title: 'Welcome',
    path: 'welcome',
  },
  GENERIC_LANDING: {
    title: 'Tentacle',
    path: 'landing/getstarted',
  },
  APP_FEEDBACK: {
    title: 'Tentacle Surveys',
    path: 'surveys/feedback',
  },
  VIDEO: {
    title: 'Tentacle | Video',
    path: 'media/learn-more-video',
  },
  SCHEDULE_DEMO: {
    title: 'Schedule A Demo',
    path: 'schedule-demo'
  },
};

const DesktopNavRoutes = [
  USECASE_NAVBAR_DROPDOWN,
  PRODUCT_NAVBAR_DROPDOWN,
  FRAMEWORK_NAVBAR_DROPDOWN,
  COMPANY_NAVBAR_DROPDOWN,
  RESOURCES_NAVBAR_DROPDOWN,
];

const MobileNavRoutes = [
  USECASE_NAVBAR_DROPDOWN,
  PRODUCT_NAVBAR_DROPDOWN,
  FRAMEWORK_ROUTES.FRAMEWORKS_DIRECTORY,
  COMPANY_NAVBAR_DROPDOWN,
  RESOURCES_NAVBAR_DROPDOWN,
];

const FooterContentRoutes = [
  RouteList.CONTACT,
  POLICY_ROUTES.COOKIES, 
  POLICY_ROUTES.PRIVACY,
  POLICY_ROUTES.TERMS
];

// remove RESOURCES_ROUTES.FREQUENTLY_ASKED from footer resources until page updates

export {
  COMPANY_ROUTES,
  PRODUCT_ROUTES,
  FRAMEWORK_ROUTES,
  DesktopNavRoutes,
  FooterContentRoutes,
  MobileNavRoutes,
  RouteList,
};
