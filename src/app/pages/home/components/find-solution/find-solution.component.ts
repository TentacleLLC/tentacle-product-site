import { Component } from '@angular/core';
import { GoogleAnalyticsService } from 'src/app/services/index.js';
import { Router } from '@angular/router';

import { IconNames } from 'src/assets/icons/index.js';
import { FindSolutionContent } from './find-solution.content.js';

@Component({
  selector: 'find-solution',
  templateUrl: './find-solution.component.html',
  styleUrls: ['./find-solution.component.scss'],
})
export class FindSolution {
  content = FindSolutionContent;
  selectedCase: {
    title: string;
    options: { icon: IconNames; title: string; body: string }[]
    actionPrompt: string;
  } = FindSolutionContent.useCases[0];

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    public router: Router
  ) {}

  public setSelectedCase(selectedCaseTitle: string): void {
    console.log(this.selectedCase);
    const selectedCaseIndex = this.content.useCases.findIndex(
      (option) => option.title === selectedCaseTitle
    );
    this.selectedCase = this.content.useCases[selectedCaseIndex];
  }
}
