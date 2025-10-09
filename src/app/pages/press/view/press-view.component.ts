import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import { Releases } from '../../../../assets/press/releases';
import { SeoService } from '../../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-press-view',
  templateUrl: './press-view.component.html',
  styleUrls: ['./press-view.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PressViewComponent implements OnInit, OnDestroy {
  private sub: Subscription;

  articles: any = Releases;
  releasePath: string;
  releaseData: any;

  constructor(private route: ActivatedRoute, private seoService: SeoService) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe((params) => {
      this.releasePath = './assets/press/releases/' + params['id'] + '.md';
      this.releaseData = this.articles.find((x) => x.url === params['id']);
      this.setBlogMetadata();
    });
  }

  ngOnDestroy() {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  /**
   * This method calls the SEO service to update metadata with data provided by the
   * post. In the absence of specific metadata, we use our generic blog post object.
   */
  private setBlogMetadata(): void {
    let blogMetadata = {};

    if (this.releaseData) {
      blogMetadata = this.releaseData.metadata
        ? {
            ...this.releaseData.metadata,
            canonicalPath: `press/releases/${this.releaseData.url}`
          }
        : {
            ...RouteMetadata.BLOG_POST,
            canonicalPath: `press/releases/${this.releaseData.url}`
          };

      this.seoService.setMetadata(blogMetadata);
    }
  }
}
