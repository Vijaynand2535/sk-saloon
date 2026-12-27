import { Component } from '@angular/core';
import { salonServices, SalonService } from '../../data/salon-data';

@Component({
  selector: 'app-services-section',
  standalone: true,
  template: `
    <section class="section section-cream" id="services">
      <div class="container">
        <div class="section-heading"><div><span class="section-kicker">OUR SERVICES</span><h2 class="section-title">A little something<br /><em>for every you.</em></h2></div><p class="section-copy">Explore a considered menu of hair, grooming and beauty services. Our team will help you find the right fit for your style.</p></div>
        <div class="service-tabs" role="tablist" aria-label="Service category">
          <button type="button" [class.active]="activeCategory === 'Men'" (click)="activeCategory = 'Men'" role="tab" [attr.aria-selected]="activeCategory === 'Men'">For him <span>08</span></button>
          <button type="button" [class.active]="activeCategory === 'Women'" (click)="activeCategory = 'Women'" role="tab" [attr.aria-selected]="activeCategory === 'Women'">For her <span>13</span></button>
        </div>
        <div class="service-grid">
          @for (service of visibleServices; track service.name) {
            <article class="service-card">
              <div class="service-image"><img [src]="service.image" [alt]="service.name + ' service'" loading="lazy" /><span class="service-number">{{ service.category === 'Men' ? 'M' : 'W' }} / {{ serviceIndex(service) }}</span></div>
                <div class="service-info"><div><h3>{{ service.name }}</h3><p>{{ service.description }}</p></div><span class="price">{{ service.priceLabel }}<small>EDITABLE SAMPLE</small></span></div>
            </article>
          }
        </div>
        <p class="price-note"><i class="fa-regular fa-circle-info"></i> Prices shown are editable sample placeholders only. Confirm actual service pricing with the salon before publishing.</p>
        <div class="service-cta"><span>Not sure what to choose? We’re happy to help.</span><a class="gold-link" href="#booking">Find your service <i class="fa-solid fa-arrow-right"></i></a></div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 35px; margin-bottom: 33px; }
    .section-heading .section-copy { max-width: 390px; margin-bottom: 8px; }
    .section-title em { color: var(--gold-deep); font-weight: 400; }
    .service-tabs { display: flex; gap: 29px; border-bottom: 1px solid #ddd8ce; margin-bottom: 28px; }
    .service-tabs button { position: relative; display: flex; align-items: center; gap: 11px; border: 0; background: transparent; color: #837e74; padding: 0 0 14px; font-family: var(--serif); font-size: 1.18rem; }
    .service-tabs button::after { position: absolute; right: 0; bottom: -1px; left: 0; height: 2px; background: transparent; content: ''; }
    .service-tabs button.active { color: var(--ink); }
    .service-tabs button.active::after { background: var(--gold); }
    .service-tabs button span { color: var(--gold-deep); font-family: var(--sans); font-size: .58rem; }
    .service-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px 19px; }
    .service-card { min-width: 0; border: 1px solid transparent; background: white; transition: border-color .35s ease, box-shadow .35s ease, transform .35s ease; }
    .service-image { position: relative; overflow: hidden; aspect-ratio: 1.28; background: #e9e5de; }
    .service-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .55s cubic-bezier(.2,.75,.25,1); }
    .service-card:hover .service-image img { transform: scale(1.06); }
    @media (hover: hover) and (pointer: fine) { .service-card:hover { transform: translateY(-5px); border-color: rgba(185,154,102,.55); box-shadow: 0 15px 35px rgba(41,37,31,.1); } }
    .service-number { position: absolute; bottom: 12px; left: 12px; background: rgba(17,17,17,.79); color: #e4d4b3; padding: 6px 9px; font-size: .56rem; letter-spacing: .11em; }
    .service-info { display: flex; min-height: 119px; justify-content: space-between; gap: 10px; padding: 15px 14px; }
    .service-info h3 { margin: 0 0 6px; color: var(--ink); font-family: var(--serif); font-size: 1.08rem; font-weight: 500; }
    .service-info p { max-width: 175px; margin: 0; color: #817d75; font-size: .7rem; line-height: 1.55; }
    .price { flex: 0 0 auto; color: var(--gold-deep); font-size: .72rem; font-weight: 700; text-align: right; white-space: nowrap; }
    .price small { display: block; margin-top: 5px; color: #a8a39a; font-size: .43rem; font-weight: 500; letter-spacing: .06em; }
    .price-note { display: flex; align-items: flex-start; gap: 8px; margin: 19px 0 0; color: #7a756d; font-size: .7rem; line-height: 1.6; }
    .price-note i { margin-top: 2px; color: var(--gold-deep); }
    .service-cta { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #e2ded6; margin-top: 34px; padding-top: 22px; color: #77736b; font-size: .81rem; }
    @media (max-width: 1199px) { .service-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 767px) { .section-heading { display: block; } .section-heading .section-copy { margin: 0; } .service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; } .service-info { flex-direction: column; min-height: 150px; padding: 12px; } .service-info p { max-width: none; } .price { text-align: left; } .price small { display: block; margin: 4px 0 0; font-size: .54rem; } .service-cta { align-items: flex-start; gap: 17px; } }
    @media (max-width: 390px) { .service-grid { grid-template-columns: 1fr; } .service-info { min-height: 0; } }
    @media (prefers-reduced-motion: reduce) { .service-card, .service-image img { transition: none; } }
  `],
})
export class ServicesSectionComponent {
  readonly services = salonServices;
  activeCategory: 'Men' | 'Women' = 'Men';

  get visibleServices(): SalonService[] {
    return this.services.filter((service) => service.category === this.activeCategory);
  }

  serviceIndex(service: SalonService): string {
    const index = this.visibleServices.indexOf(service) + 1;
    return String(index).padStart(2, '0');
  }
}