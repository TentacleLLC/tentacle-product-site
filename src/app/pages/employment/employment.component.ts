import { Component, OnInit } from '@angular/core';

import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

import { EmploymentContent } from './employment.content';
import JobPosts from 'src/assets/jobPosts/posts';

@Component({
  selector: 'app-employment',
  templateUrl: './employment.component.html',
  styleUrls: ['./employment.component.scss']
})
export class EmploymentComponent implements OnInit {
  heroBanner = EmploymentContent.heroContent;
  cultureStatements = EmploymentContent.tentacleCultureStatements;
  openPositions = JobPosts;

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.WORK);
  }
}
