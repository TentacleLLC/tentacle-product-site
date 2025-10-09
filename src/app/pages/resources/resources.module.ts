import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SeoService } from '../../services';
import { ComponentsModule } from 'src/app/components/components.module';
import { GDPRLibrary } from './sub-pages/gdpr-library/gdpr-library.component';
import { LibraryNavigationComponent } from './sub-pages/gdpr-library/components/library-navigation/library-navigation.component';
import { ContentViewerComponent } from './sub-pages/gdpr-library/components/content-viewer/content-viewer.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { FrequentlyAskedComponent } from './sub-pages/frequently-asked/frequently-asked.component';
import { TermsAndDefComponent } from './sub-pages/terms/terms.component';

@NgModule({
  declarations: [GDPRLibrary, LibraryNavigationComponent, ContentViewerComponent, FrequentlyAskedComponent, TermsAndDefComponent],
  imports: [CommonModule, ComponentsModule, MatExpansionModule],
  providers: [SeoService]
})
export class ResourcesModule {}
