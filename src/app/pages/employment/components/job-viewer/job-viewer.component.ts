import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import JobPosts from 'src/assets/jobPosts/posts';
import { SeoService } from '../../../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { EmploymentContent } from '../../employment.content';

@Component({
  selector: 'job-viewer',
  templateUrl: './job-viewer.component.html',
  styleUrls: ['./job-viewer.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class JobViewerComponent implements OnInit, OnDestroy {
  private subscription: Subscription;

  jobPosts: any = JobPosts;
  jobPostPath: string;
  jobPostData: any;
  heroBanner = EmploymentContent.heroContent;

  constructor(private route: ActivatedRoute, private seoService: SeoService) {}

  ngOnInit() {
    this.subscription = this.route.params.subscribe((params) => {
      this.jobPostPath = './assets/jobPosts/descriptions/' + params['id'] + '.md';
      this.jobPostData = this.jobPosts.find((x) => x.descriptionUrl === params['id']);
      this.setBlogMetadata();
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  onClickGetInTouch() {
    const mail = document.createElement('a');
    mail.href =
      'mailto:employment@tentacleco.com?subject=' +
      this.jobPostData.title +
      '&body=We%E2%80%99re%20looking%20for%20some%20amazingly%20talented%20people.%20Please%20share%20the%20the%20following%20information%3A%0D%0A%0D%0A-%20Name%0D%0A-%20Resume%0D%0A-%20Email%0D%0A-%20Phone%0D%0A-%20LinkedIn%20Profile';
    mail.click();
  }

  /**
   * This method calls the SEO service to update metadata with data provided by the
   * post. In the absence of specific metadata, we use our generic blog post object.
   */
  private setBlogMetadata(): void {
    let postMetadata = {};

    if (this.jobPostData) {
      const url = `work-with-us/post/${this.jobPostData.descriptionUrl}`;

      postMetadata = this.jobPostData.metadata
        ? {
            ...this.jobPostData.metadata,
            canonicalPath: url
          }
        : {
            ...RouteMetadata.JOB_POST,
            canonicalPath: url
          };

      this.seoService.setMetadata(postMetadata);
    }
  }
}
