import { Component } from '@angular/core';
import { AboutSectionComponent } from '../sections/about-section.component';
import { BranchesSectionComponent } from '../sections/branches-section.component';
import { BookingSectionComponent } from '../sections/booking-section.component';
import { ContactSectionComponent } from '../sections/contact-section.component';
import { GallerySectionComponent } from '../sections/gallery-section.component';
import { HeroSectionComponent } from '../sections/hero-section.component';
import { ServicesSectionComponent } from '../sections/services-section.component';
import { TeamSectionComponent } from '../sections/team-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    ServicesSectionComponent,
    BranchesSectionComponent,
    GallerySectionComponent,
    TeamSectionComponent,
    BookingSectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <app-hero-section />
    <app-about-section />
    <app-services-section />
    <app-branches-section />
    <app-gallery-section />
    <app-team-section />
    <app-booking-section />
    <app-contact-section />
  `,
})
export class HomePageComponent {}