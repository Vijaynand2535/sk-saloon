import { Component } from '@angular/core';
import { galleryItems } from '../../data/salon-data';

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  template: `
    <section class="section gallery-section" id="gallery">
      <div class="container">
        <div class="gallery-heading"><div><span class="section-kicker">A LOOK INSIDE</span><h2 class="section-title">The art of feeling<br /><em>like yourself.</em></h2></div><p class="section-copy">A glimpse of the details, the craft and the calm that make an SK visit your own.</p></div>
        <div class="gallery-grid">
          @for (item of items; track item.label) {
            <figure [class]="'gallery-item ' + item.className"><img [src]="item.image" [alt]="item.label + ' at SK Unisex Saloon'" loading="lazy" /><figcaption><span>{{ item.label }}</span><i class="fa-solid fa-arrow-up-right-from-square"></i></figcaption></figure>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; background: var(--ink); color: white; }
    .gallery-section { background: var(--ink); }
    .gallery-heading { display: flex; align-items: end; justify-content: space-between; margin-bottom: 39px; }
    .section-kicker { color: var(--gold); }
    .section-title { color: white; }
    .section-title em { color: var(--gold); font-weight: 400; }
    .section-copy { max-width: 340px; margin-bottom: 7px; color: #aaa69f; }
    .gallery-grid { display: grid; grid-template-columns: 1.08fr .92fr 1fr; grid-template-rows: 255px 255px; gap: 13px; }
    .gallery-item { position: relative; overflow: hidden; margin: 0; background: #292723; }
    .gallery-item img { width: 100%; height: 100%; object-fit: cover; opacity: .85; transition: transform .75s cubic-bezier(.2,.65,.25,1), opacity .4s ease, filter .4s ease; }
    .gallery-item:hover img { transform: scale(1.05); opacity: 1; }
    .gallery-item figcaption { position: absolute; right: 0; bottom: 0; left: 0; display: flex; align-items: center; justify-content: space-between; background: linear-gradient(transparent, rgba(0,0,0,.76)); color: white; padding: 35px 18px 16px; font-family: var(--serif); font-size: 1.02rem; }
    .gallery-item figcaption i { color: var(--gold); font-size: .7rem; }
    .gallery-item figcaption span, .gallery-item figcaption i { transition: transform .35s ease; }
    .gallery-item figcaption i { transform: translate(-3px, 3px); }
    .gallery-item:hover figcaption i { transform: translate(0); }
    .gallery-item:hover figcaption span { transform: translateX(3px); }
    .gallery-tall { grid-row: span 2; }
    .gallery-wide { grid-column: span 2; }
    @media (max-width: 767px) { .gallery-heading { display: block; } .section-copy { margin: 0; } .gallery-grid { grid-template-columns: 1fr 1fr; grid-template-rows: 260px 185px 185px; gap: 9px; } .gallery-tall { grid-row: span 1; } .gallery-wide { grid-column: span 2; } .gallery-item:last-child { grid-column: span 2; } }
  `],
})
export class GallerySectionComponent {
  readonly items = galleryItems;
}