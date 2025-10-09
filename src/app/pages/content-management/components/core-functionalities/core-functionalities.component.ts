import { Component, EventEmitter, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { GoogleAnalyticsService } from 'src/app/services';
import { MessageService } from '../../message.service';

import { CoreFunctionalitiesContent } from './core-functionalities.content.js';

@Component({
  selector: 'core-functionalities',
  templateUrl: './core-functionalities.component.html',
  styleUrls: ['./core-functionalities.component.scss'],
})
export class CoreFunctionalities implements OnInit {
  sectionTitle = CoreFunctionalitiesContent.sectionTitle;
  contentCards = CoreFunctionalitiesContent.contentCards;
  smoothScrollOffset: number = -300;

  private messageSource = new BehaviorSubject<string>('service');
  currentMessage = this.messageSource.asObservable();

  constructor(public router : Router, public messageService : MessageService, public googleAnalyticsService : GoogleAnalyticsService) {}

  ngOnInit(): void {}

  jumpToSection(id) {
    if (id === 'projects') {
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'projects-summary-clicked-v1', 'production-v2', 1);
    }
    else if (id === 'questions') {
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'questions-summary-clicked-v1', 'production-v2', 1);
    }
    else if (id === 'documents') {
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'documents-summary-clicked-v1', 'production-v2', 1);
    }
    else if (id === 'connections') {
      const id = 'connections-summary';
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'connections-summary-clicked-v1', 'production-v2', 1);
    }
    else if (id === 'frameworks') {
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'frameworks-summary-clicked-v1', 'production-v2', 1);
    }
    else if (id === 'collections') {
      const yOffset = this.smoothScrollOffset; 
      const element = document.getElementById(id);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
      this.googleAnalyticsService.eventEmitter('features-events', 'collections-summary-clicked-v1', 'production-v2', 1);
    }
  }
}
