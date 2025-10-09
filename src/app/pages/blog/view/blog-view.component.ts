import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import BlogEntries from '../../../../assets/blogs/blog-entries';
import { SeoService } from '../../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-blog-view',
  templateUrl: './blog-view.component.html',
  styleUrls: ['./blog-view.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class BlogViewComponent implements OnInit, OnDestroy {
  private sub: Subscription;

  blogEntries: any = BlogEntries;
  blogPath: string;
  blogData: any;

  constructor(private route: ActivatedRoute, private seoService: SeoService) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe((params) => {
      this.blogPath = './assets/blogs/blogPosts/' + params['id'] + '.md';
      this.blogData = this.blogEntries.find((x) => x.url === params['id']);
      this.setBlogMetadata();
    });
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }

  /**
   * This method calls the SEO service to update metadata with data provided by the
   * post. In the absence of specific metadata, we use our generic blog post object.
   */
  private setBlogMetadata(): void {
    let blogMetadata = {};

    if (this.blogData) {
      blogMetadata = this.blogData.metadata
        ? {
            ...this.blogData.metadata,
            canonicalPath: `blog/post/${this.blogData.url}`
          }
        : {
            ...RouteMetadata.BLOG_POST,
            canonicalPath: `blog/post/${this.blogData.url}`
          };

      this.seoService.setMetadata(blogMetadata);
    }
  }
}
