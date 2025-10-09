import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PageComponents } from './pages/page-directory';
import { RouteList } from './routes/RouteConfig';

const routes: Routes = [
  {
    path: RouteList.HOME.path,
    component: PageComponents.HomeComponent,
  },
  {
    path: RouteList.WORK.path,
    component: PageComponents.EmploymentComponent,
  },
  {
    path: RouteList.JOB_POST.path,
    component: PageComponents.JobViewerComponent,
  },
  {
    path: RouteList.WELCOME.path,
    component: PageComponents.WelcomeComponent,
  },
  {
    path: RouteList.CONTENT_MANAGEMENT.path,
    component: PageComponents.FeaturesComponent,
  },
  {
    path: RouteList.PRODUCT_ASSESSMENTS.path,
    component: PageComponents.AssessmentsComponent,
  },
  {
    path: RouteList.RISK_EVALUATION.path,
    component: PageComponents.RiskComponent,
  },
  {
    path: RouteList.BLOG.path,
    component: PageComponents.BlogListComponent,
  },
  {
    path: RouteList.ARTICLE.path,
    component: PageComponents.BlogViewComponent,
  },
  {
    path: RouteList.PRESS.path,
    component: PageComponents.PressListComponent,
  },
  {
    path: RouteList.RELEASE.path,
    component: PageComponents.PressViewComponent,
  },
  {
    path: RouteList.TERMS.path,
    component: PageComponents.TermsComponent,
  },
  {
    path: RouteList.PRIVACY.path,
    component: PageComponents.PrivacyComponent,
  },
  {
    path: RouteList.COOKIES.path,
    component: PageComponents.CookiesComponent,
  },
  {
    path: RouteList.CONTACT.path,
    component: PageComponents.ContactComponent,
  },
  { path: RouteList.GDPR_LIBRARY.path, component: PageComponents.GDPRLibrary },
  {
    path: RouteList.FREQUENTLY_ASKED.path,
    component: PageComponents.FrequentlyAskedComponent,
  },
  {
    path: RouteList.CASE_STUDIES.path,
    component: PageComponents.CaseStudiesComponent,
  },
  {
    path: RouteList.GENERIC_LANDING.path,
    component: PageComponents.GenericLandingPageComponent,
  },
  { path: RouteList.APP_FEEDBACK.path, component: PageComponents.AppFeedbackComponent },
  { path: RouteList.ABOUT_US.path, component: PageComponents.AboutUsComponent },
  { path: RouteList.TERMS_AND_DEFS.path, component: PageComponents.TermsAndDefComponent },
  { path: RouteList.GUIDES.path, component: PageComponents.GuidesListComponent },
  { path: RouteList.GUIDE.path, component: PageComponents.GuidesViewComponent },
  { path: RouteList.VIDEO.path, component: PageComponents.VideoComponent },
  {
    path: RouteList.FRAMEWORK_SPOTLIGHT.path,
    component: PageComponents.FrameworkSpotlightComponent,
  },
  {
    path: RouteList.FRAMEWORKS_DIRECTORY.path,
    component: PageComponents.FrameworkDirectoryComponent,
  },
  {
    path: RouteList.SCHEDULE_DEMO.path,
    component: PageComponents.ScheduleDemoComponent,
  },
  {
    path: RouteList.USE_CASE_SPOTLIGHT.path,
    component: PageComponents.UseCaseSpotlightComponent,
  },
  { path: '', redirectTo: RouteList.HOME.path, pathMatch: 'full' }, // redirect to `first-component`
  { path: '**', component: PageComponents.HomeComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      initialNavigation: 'enabled',
      scrollPositionRestoration: 'top',
    }),
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
