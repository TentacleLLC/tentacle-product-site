import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { KeyValuePipe } from '@angular/common';

@Component({
  selector: 'content-viewer',
  templateUrl: './content-viewer.component.html',
  styleUrls: ['./content-viewer.component.scss']
})
export class ContentViewerComponent {
  @Input() articleKeys = null;
  @Input() articleIndex = null;
  @Input() currentChapter = null;
  @Input() currentArticle = null;
  @Input() currentRecital = null;
  @Input() navigateToContent: (contentType, itemNumber) => void = null;

  private numeralReference = {
    I: '1',
    II: '2',
    III: '3',
    IV: '4',
    V: '5',
    VI: '6',
    VII: '7',
    VIII: '8',
    IX: '9',
    X: '10',
    XI: '11'
  };

  constructor(private router: Router) {}

  /**
   * This method ensures that Requirements are printed in the order they're listed
   * @params firstValue and secondValue are the KeyValue objects supplied to the function
   * @returns a constant 0 to ensure the order is unchanged
   * */
  public keyValueComparator(firstValue, secondValue): number {
    return 0;
  }

  /**
   * Parses text for Article and Chapter References
   * @param text - Requirement or Subrequirement text from a particular Article
   * @returns input text with a tags substituted in for Article and Chapter references
   */
  public parseArticleDetails(text: string): string {
    if (text.includes('Article') || text.includes('Chapter')) {
      let modifiedText = '';
      const articleReferences = text.match(/(Article\s\d+)|(Articles\s\d+)/g);
      const chapterReferences = text.match(/(Chapter\s[IVX]+)/g);

      if (articleReferences && articleReferences.length > 0) {
        articleReferences.forEach((reference) => {
          // Using a different substring if text contains "Articles"
          const articleNumber =
            reference.substring(7)[0] === 's'
              ? reference.substring(9)
              : reference.substring(8);
          const referenceLink = `<a href="/resources/gdpr?article=${articleNumber}">${reference}</a>`;

          modifiedText =
            modifiedText === ''
              ? text.replace(reference, referenceLink)
              : modifiedText.replace(reference, referenceLink);
        });
      }

      if (chapterReferences && chapterReferences.length > 0) {
        chapterReferences.forEach((reference) => {
          const chapterNumber = this.numeralReference[reference.substring(8)];
          const referenceLink = `<a href="/resources/gdpr?chapter=${chapterNumber}">${reference}</a>`;
          modifiedText =
            modifiedText === ''
              ? text.replace(reference, referenceLink)
              : modifiedText.replace(reference, referenceLink);
        });
      }

      if (modifiedText !== '') return modifiedText;
    }

    return text;
  }

  /**
   * @param articleNumber 1 - 99
   * @returns the full title of the provided Article
   */
  public retrieveArticleTitle(articleNumber: number): string {
    const key = this.articleKeys[articleNumber - 1];
    return this.articleIndex[key].title;
  }

  /**
   * @param recitalNumber 1 - 173
   * @returns string without parentheses
   */
  public trimRecitalNumber(recitalNumber: string): string {
    return recitalNumber.substring(1, recitalNumber.length - 1);
  }
}
