import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssHighLighterDirective } from './shared/directives/cssHighLighter.directive';
import { AdvanceCssDirective } from './shared/directives/advanceCss.directive';
import { LowerCaseDirective } from './shared/directives/lowerCase.directive';

@NgModule({
  declarations: [
    AppComponent,
    CssHighLighterDirective,
    AdvanceCssDirective,
    LowerCaseDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
