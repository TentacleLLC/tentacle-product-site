import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'library-navigation',
  templateUrl: './library-navigation.component.html',
  styleUrls: ['./library-navigation.component.scss']
})
export class LibraryNavigationComponent implements OnChanges {
  @Input() articleKeys = null;
  @Input() articleIndex = null;
  @Input() chapterData = null;
  @Input() navigateToContent: (contentType, itemNumber) => void = null;
  @Input() showingRecitals: boolean;
  showChapters = false;
  showRecitals = false;
  recitalArray = [];

  constructor(private router: Router) {
    this.createRecitalItems();
  }

  ngOnChanges(changes: SimpleChanges) {
    // if recital data is freshly loaded and recital tab isn't active, then show
    if (changes.showingRecitals.currentValue && !this.showRecitals) {
      this.changeNavigationType('recitals');
    }

    // if chapter/article data is freshly loaded and chapter tab isn't active then show
    if (!changes.showingRecitals.currentValue && !this.showChapters) {
      this.changeNavigationType('chapters');
    }
  }

  /**
   * Change navigation items
   * @param contentType 'chapters' or 'recitals'
   */
  public changeNavigationType(contentType: string): void {
    if (contentType === 'chapters') {
      this.showChapters = true;
      this.showRecitals = false;
    }
    if (contentType === 'recitals') {
      this.showRecitals = true;
      this.showChapters = false;
    }
  }

  /**
   * @param articleNumber 1 - 99
   * @returns full or truncated Article title
   */
  public printArticleTitle(articleNumber: number): string {
    const key = this.articleKeys[articleNumber - 1];
    const title = this.articleIndex[key].title;

    if (title.length > 35) {
      const splitTitle = title.split(' ');
      return `${splitTitle[0]} ${splitTitle[1]} ${splitTitle[2]} ${splitTitle[3]}...`;
    } else {
      return title;
    }
  }

  /**
   * Need to create a full array to generate recital navigation boxes
   */
  private createRecitalItems(): void {
    const recitalCount = 173;
    for (let i = 1; i <= recitalCount; i++) {
      this.recitalArray.push(i);
    }
  }
}
