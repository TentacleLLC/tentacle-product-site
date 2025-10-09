import { Injectable, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

import { RouteList } from 'src/app/routes/RouteConfig';

@Injectable()
export class SeoService {
  constructor(
    @Inject(DOCUMENT) private dom,
    private metaTagService: Meta,
    private titleService: Title
  ) {}

  /**
   * This method accepts a metadata object associated with a page
   * and adds the relevant tags and JSON linked data
   * @param metadata object set in the RouteMetadata file
   */
  public setMetadata(metadata): void {
    this.handleCanonicalUrl(metadata.canonicalPath);
    this.handlePageJSONLD(metadata.jsonLD);

    if (metadata.title) this.titleService.setTitle(metadata.title);
    if (metadata.fixedTags && metadata.fixedTags.length > 0)
      this.addFixedTags(metadata.fixedTags);
    if (metadata.dynamicTags && metadata.dynamicTags.length > 0)
      this.updateDynamicTags(metadata.dynamicTags);
  }

  private addFixedTags(fixedTags) {
    this.metaTagService.addTags(fixedTags);
  }

  /**
   * This method removes any script elements containing JSON linked data
   * and adds the new element to the document
   * @param linkedData JSON linked data in string format
   */
  private handlePageJSONLD(linkedData: string): void {
    this.removeJSONLD();

    if (linkedData) {
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.textContent = linkedData;
      document.head.appendChild(script);
    }
  }

  /**
   * Method removes script elements containing JSON linked data
   */
  private removeJSONLD(): void {
    const existingScript: HTMLElement = this.dom.querySelector('script[type="application/ld+json"]');
    if (existingScript) existingScript.remove();
  }

  /**
   * Pages that are meant to be indexed will need their path associated with a
   * canonical tag element. This method adds the tag element to the head of the document
   * for a indexed page and removes the canonical element for a non-indexed page.
   * @param canonicalPath This variable will be a string path if the page is meant to
   * be indexed, if not, this variable will be null
   */
  private handleCanonicalUrl(canonicalPath: string): void {
    this.removeCanonicalUrl();

    if (canonicalPath !== null) {
      const canonicalLink: HTMLLinkElement = this.dom.createElement('link');
      const baseUrl = 'https://tentacle.co';
      const attributeUrl = canonicalPath === RouteList.HOME.path ? baseUrl : `${baseUrl}/${canonicalPath}`;
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', attributeUrl);
      this.dom.head.appendChild(canonicalLink);
    }
  }

  /**
   * Canonical tags need to removed before setting new ones,
   * there also should be no canonical tags on non-indexed pages
   */
  private removeCanonicalUrl(): void {
    const existingLink: HTMLLinkElement = this.dom.querySelector('link[rel="canonical"]');
    if (existingLink) existingLink.remove();
  }

  private updateDynamicTags(dynamicTags) {
    dynamicTags.forEach((tag) => {
      this.metaTagService.updateTag(tag);
    });
  }
}
