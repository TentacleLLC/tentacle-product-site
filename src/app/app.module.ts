import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { ComponentsModule } from './components/components.module';
import { PageModules } from './pages/page-directory';
import { ServiceCollection } from './services';
import { RecaptchaModule } from "ng-recaptcha";

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule.withServerTransition({ appId: 'serverApp' }),
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ComponentsModule,
    MatIconModule,
    RecaptchaModule,
    ...PageModules,
  ],
  providers: [
    { provide: 'googleTagManagerId', useValue: 'GTM-527Z9F8' },
    ...ServiceCollection,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
