import { Component, OnInit } from '@angular/core';

import { SeoService } from 'src/app/services';
import { IconNames } from 'src/assets/icons';
import  BlogEntries from '../../../../assets/blogs/blog-entries';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss']
})
export class BlogListComponent implements OnInit {
  heroBanner: any = {
    iconName: IconNames.CIRCLE_PEN,
    heading: 'Tentacle Blog',
    subtitle: 'From security to equality, learn more about the things we value'
  };

  blogEntries: any = BlogEntries;
  selectedCategory: any;

  constructor(private seoService: SeoService) {}

  ngDoCheck() {
    if (this.selectedCategory === 'undefined') {
      this.selectedCategory = null;
    }
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.BLOG);
  }
}
