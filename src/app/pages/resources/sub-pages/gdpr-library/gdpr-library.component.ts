import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import * as chapters from './gdpr-content/chapters.json';
import * as articleData from './gdpr-content/articles.json';
import * as recitalData from './gdpr-content/recitals.json';
import { PlatformInspectorService, SeoService } from 'src/app/services';

const libraryContentMap = {
  chapter: 'chapter',
  article: 'article',
  recital: 'recital'
};

@Component({
  selector: 'app-gdpr-library',
  templateUrl: './gdpr-library.component.html',
  styleUrls: ['./gdpr-library.component.scss']
})
export class GDPRLibrary implements OnInit {
  isValidPlatform = false;
  articleIndex = articleData.index;
  articleKeys = Object.keys(articleData.index);
  recitalKeys = Object.keys(recitalData.index);
  recitalIndex = recitalData.index;
  chapterData = chapters.index;
  currentChapter = null;
  currentArticle = null;
  currentRecital = null;
  showingRecitals = null;

  constructor(
    private platformInspectorService: PlatformInspectorService,
    private seoService: SeoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.isValidPlatform = this.platformInspectorService.PlatformBrowser();
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.GDPR);

    if (this.isValidPlatform) {
      this.route.queryParams.subscribe((params) => {
        if (Object.keys(params).length > 0) this.handleQueryParams(params);
        else this.navigateToStart();
        this.checkScrollHeight();
      });
    }
  }

  /**
   * This method inspects the query parameters and loads the appropriate data
   * @param params - chapter/article/recital and item number
   */
  private handleQueryParams(params): void {
    const targetParam = Object.keys(params)[0];
    const targetParamValue = params[targetParam] - 1;

    switch (libraryContentMap[targetParam.toLowerCase()]) {
      case libraryContentMap.article:
        this.resetLibrary();
        if (this.articleKeys[targetParamValue]) {
          const key = this.articleKeys[targetParamValue];
          this.currentArticle = this.articleIndex[key];
        } else {
          this.navigateToStart();
        }
        break;
      case libraryContentMap.chapter:
        this.resetLibrary();
        if (this.chapterData[targetParamValue])
          this.currentChapter = this.chapterData[targetParamValue];
        else this.navigateToStart();
        break;
      case libraryContentMap.recital:
        this.resetLibrary();
        if (this.recitalKeys[targetParamValue]) {
          const key = this.recitalKeys[targetParamValue];
          this.currentRecital = this.recitalIndex[key];
          this.showingRecitals = true;
        } else {
          this.navigateToStart();
        }
        break;
      default:
        this.resetLibrary();
    }
  }

  /**
   * This method updates the URL to retrieve the desired content.
   * All links inserted into parsed content should use this method.
   * @param contentType - One of the LibraryContentTypes
   * @param itemNumber - The desired article/chapter/recital
   */
  public navigateToContent(contentType, itemNumber): void {
    const routeParams = {};

    if (libraryContentMap[contentType]) {
      routeParams[contentType] = itemNumber;
      this.router.navigate(['resources', 'gdpr'], { queryParams: routeParams });
    }
  }

  /**
   * Ensures any content changes place user at good position
   */
  private checkScrollHeight(): void {
    window.scrollTo(0, 0);
  }

  /**
   * If a user navigates to the GDPR library without a specific destination
   * or attempts to navigate to content that doesn't exist,
   * we place them at the first chapter
   */
  private navigateToStart(): void {
    this.navigateToContent('chapter', 1);
  }

  /** Clear any Articles, Recitals or Chapters in memory */
  private resetLibrary(): void {
    this.currentRecital = null;
    this.currentArticle = null;
    this.currentChapter = null;
    this.showingRecitals = false;
  }
}
