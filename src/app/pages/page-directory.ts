import { EmploymentModule } from './employment/employment.module';
import { HomeModule } from './home/home.module';
import { FeaturesModule } from './content-management/features.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { WelcomeModule } from './welcome/welcome.module';
import { BlogModule } from './blog/blog.module';
import { ResourcesModule } from './resources/resources.module';
import { FrameworkSpotlightModule } from './framework-spotlight/framework-spotlight.module';
import { FrameworkDirectoryModule } from './framework-directory/framework-directory.module';
import { ScheduleDemoModule } from './schedule-demo/schedule-demo.module';
import { CaseStudiesModule } from './case-studies/case-studies.module';
import { UseCaseSpotlightModule } from './use-case-spotlight/use-case-spotlight.module';

import { EmploymentComponent } from './employment/employment.component';
import { JobViewerComponent } from './employment/components/job-viewer/job-viewer.component';
import { HomeComponent } from './home/home.component';
import { FeaturesComponent } from './content-management/features.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { BlogListComponent } from './blog/list/blog-list.component';
import { BlogViewComponent } from './blog/view/blog-view.component';
import { TermsComponent } from './terms/terms.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { CookiesComponent } from './cookies/cookies.component';
import { ContactComponent } from './contact/contact.component';
import { AssessmentsComponent } from './assessments/assessments.component';
import { ResourcesComponent } from './resources/resources.component';
import { GDPRLibrary } from './resources/sub-pages/gdpr-library/gdpr-library.component';
import { GenericLandingPageComponent } from './landing/pages/generic-landing-page/generic-landing-page.component';
import { LandingModule } from './landing/landing.module';
import { AppFeedbackComponent } from './surveys/app-feedback/app-feedback.component';
import { AppFeedbackModule } from './surveys/app-feedback/app-feedback.module';
import { FrequentlyAskedComponent } from './resources/sub-pages/frequently-asked/frequently-asked.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { AboutUsModule } from './about-us/about-us.module';
import { TermsAndDefComponent } from './resources/sub-pages/terms/terms.component';
import { RiskModule } from './risk-evaluation/risk.module';
import { RiskComponent } from './risk-evaluation/risk.component';
import { GuidesListComponent } from './resources/sub-pages/guides/list/guides-list.component';
import { GuidesViewComponent } from './resources/sub-pages/guides/view/guides-view.component';
import { GuidesModule } from './resources/sub-pages/guides/guides.module';
import { PressListComponent } from './press/list/press-list.component';
import { PressViewComponent } from './press/view/press-view.component';
import { PressModule } from './press/press.module';
import { VideoComponent } from './video/video.component';
import { FrameworkSpotlightComponent } from './framework-spotlight/framework-spotlight.component';
import { FrameworkDirectoryComponent } from './framework-directory/framework-directory.component';
import { ScheduleDemoComponent } from './schedule-demo/schedule-demo.component';
import { CaseStudiesComponent } from './case-studies/case-studies.component';
import { UseCaseSpotlightComponent } from './use-case-spotlight/use-case-spotlight.component';

const PageModules = [
  EmploymentModule,
  HomeModule,
  FeaturesModule,
  AssessmentsModule,
  WelcomeModule,
  BlogModule,
  ResourcesModule,
  LandingModule,
  AppFeedbackModule,
  AboutUsModule,
  RiskModule,
  GuidesModule,
  PressModule,
  FrameworkSpotlightModule,
  FrameworkDirectoryModule,
  ScheduleDemoModule,
  CaseStudiesModule,
  UseCaseSpotlightModule,
];

// revisit when investigating lazy loading
const PageComponents = {
  EmploymentComponent,
  HomeComponent,
  FeaturesComponent,
  WelcomeComponent,
  BlogListComponent,
  BlogViewComponent,
  TermsComponent,
  PrivacyComponent,
  CookiesComponent,
  ContactComponent,
  AssessmentsComponent,
  ResourcesComponent,
  GDPRLibrary,
  GenericLandingPageComponent,
  AppFeedbackComponent,
  FrequentlyAskedComponent,
  AboutUsComponent,
  TermsAndDefComponent,
  RiskComponent,
  GuidesListComponent,
  GuidesViewComponent,
  PressListComponent,
  PressViewComponent,
  VideoComponent,
  JobViewerComponent,
  FrameworkSpotlightComponent,
  FrameworkDirectoryComponent,
  ScheduleDemoComponent,
  CaseStudiesComponent,
  UseCaseSpotlightComponent,
};

export { PageModules, PageComponents };
