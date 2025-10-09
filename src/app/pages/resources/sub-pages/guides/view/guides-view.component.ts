import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import { Guides } from '../../../../../../assets/guides/guides';
import { SeoService } from '../../../../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-guides-view',
  templateUrl: './guides-view.component.html',
  styleUrls: ['./guides-view.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class GuidesViewComponent implements OnInit, OnDestroy {
  private sub: Subscription;

  guides: any = Guides;
  guidePath: string;
  guideData: any;

  constructor(private route: ActivatedRoute, private seoService: SeoService) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe((params) => {
      this.guidePath = './assets/guides/guide/' + params['id'] + '.md';
      this.guideData = this.guides.find((x) => x.url === params['id']);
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

    if (this.guideData) {
      blogMetadata = this.guideData.metadata
        ? {
            ...this.guideData.metadata,
            canonicalPath: `guides/guide/${this.guideData.url}`
          }
        : {
            ...RouteMetadata.BLOG_POST,
            canonicalPath: `guides/guide/${this.guideData.url}`
          };

      this.seoService.setMetadata(blogMetadata);
    }
  }
}
