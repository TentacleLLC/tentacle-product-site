export const COMPANY_ROUTES = {
  ABOUT_US: {
    title: 'About Us',
    path: 'about-us',
  },
  WORK: {
    title: 'Work With Us',
    path: 'work-with-us',
  },
  JOB_POST: {
    title: 'Join Our Team',
    path: 'work-with-us/post/:id',
  },
  PRESS: {
    title: 'Press',
    path: 'press',
  },
  RELEASE: {
    title: 'Press Releases',
    path: 'press/release/:id',
  },
};

export const COMPANY_NAVBAR_DROPDOWN = {
  title: 'Company',
  listRoutes: [
    COMPANY_ROUTES.ABOUT_US,
    COMPANY_ROUTES.PRESS,
  ],
};
