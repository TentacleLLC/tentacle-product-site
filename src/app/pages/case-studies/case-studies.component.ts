import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

import { RouteMetadata } from '@routes/RouteMetadata';
import { SeoService } from '@services/index';

interface CaseStudyForm {
  email: string
}

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.component.html',
  styleUrls: ['./case-studies.component.scss']
})
export class CaseStudiesComponent implements OnInit, OnDestroy {
  caseStudyForm: CaseStudyForm;
  heroTitle = 'Download Case Study';
  heroCaption = 'Learn how Blue Mountain Quality Resources is reducing monthly workload and providing customers a more comprehensive view into their security posture.';
  emailPlaceholder = 'Please Enter a Work Email';
  email: string;
  submitLabel = 'Download';
  hasDownloadedForm = false;
  routeSubscription: Subscription;

  downloadedTitle = 'Thanks for your interest!';
  downloadedCaption = 'Try Tentacle for free and significantly reduce your workload.';
  getStarted = 'Get Started';
  cmsPath = 'https://tentacle.io/sign-up';
  pdfPath = `${window.location.origin}/assets/caseStudies/Tentacle Case Study_Blue Mountain.pdf`;

  constructor(
    private httpClient: HttpClient,
    private route: ActivatedRoute,
    private seoService: SeoService,
  ) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.CASE_STUDIES);

    this.routeSubscription = this.route.queryParams.subscribe((params) => {
      const downloadStatus = params['status'];
      this.hasDownloadedForm = downloadStatus && downloadStatus === 'downloaded';
    });
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) this.routeSubscription.unsubscribe();
  }

  onClickGetStarted(): void {
    window.location.href = this.cmsPath;
  }

  onFormSubmit(): void {
    const formData = new FormData();
    formData.append('email', this.email);

    this.httpClient
      .post('https://hooks.zapier.com/hooks/catch/7976241/31qdpvr', formData)
      .subscribe((data) => {
        window.open(this.pdfPath, '_blank');
        const url = new URL(window.location.href);
        url.searchParams.set('status', 'downloaded');
        window.location.href = url.toString();
    });
  }
}
