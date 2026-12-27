import { Component } from '@angular/core';
import { salonBranches } from '../../data/salon-data';

@Component({
  selector: 'app-branches-section',
  standalone: true,
  template: `
    <section class="section branches-section" id="branches">
      <div class="container">
        <div class="section-heading"><div><span class="section-kicker">COME FIND US</span><h2 class="section-title">Three Pune doors.<br /><em>One warm welcome.</em></h2></div><p class="section-copy">Choose the SK Unisex Saloon location that works for you. Each card includes the confirmed Pune address where available.</p></div>
        <div class="branch-grid">
          @for (branch of branches; track branch.name; let index = $index) {
            <article class="branch-card" [id]="'branch-' + (index + 1)">
              <div class="branch-image"><img [src]="branch.image" [alt]="branch.name + ' salon interior'" loading="lazy" /><span>0{{ index + 1 }} <i></i> PUNE</span></div>
              <div class="branch-info"><span class="branch-location"><i class="fa-solid fa-location-dot"></i> {{ branch.location }}</span><h3>{{ branch.name }}</h3>
                <div class="branch-details"><p><i class="fa-regular fa-map"></i>{{ branch.address }}</p><p><i class="fa-solid fa-phone"></i>{{ branch.phone }}</p></div>
                <div class="branch-actions"><a class="gold-link" href="#booking">Book this branch <i class="fa-solid fa-arrow-right"></i></a></div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 43px; }
    .section-heading .section-copy { max-width: 430px; margin-bottom: 8px; }
    .section-title em { color: var(--gold-deep); font-weight: 400; }
    .branch-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 23px; }
    .branch-card { min-width: 0; border: 1px solid #ece9e2; background: white; transition: border-color .35s ease, box-shadow .35s ease, transform .35s ease; }
    .branch-image { position: relative; overflow: hidden; aspect-ratio: 4 / 5; background: #efede7; }
    .branch-image img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
    @media (hover: hover) and (pointer: fine) { .branch-card:hover { transform: translateY(-4px); border-color: var(--gold); box-shadow: 0 14px 32px rgba(41,37,31,.1); } }
    .branch-card:hover .branch-image img { transform: none; }
    .branch-image > span { position: absolute; right: 13px; bottom: 13px; display: flex; align-items: center; gap: 8px; background: rgba(17,17,17,.8); color: white; padding: 8px 10px; font-size: .56rem; letter-spacing: .13em; }
    .branch-image > span i { width: 14px; height: 1px; background: var(--gold); }
    .branch-info { padding: 22px 21px 20px; }
    .branch-location { color: var(--gold-deep); font-size: .63rem; letter-spacing: .08em; text-transform: uppercase; }
    .branch-info h3 { min-height: 48px; margin: 9px 0 14px; color: var(--ink); font-family: var(--serif); font-size: 1.35rem; font-weight: 500; }
    .branch-details { display: grid; gap: 10px; border-top: 1px solid #efede8; padding-top: 15px; }
    .branch-details p { display: flex; gap: 10px; margin: 0; color: #77736b; font-size: .72rem; line-height: 1.55; }
    .branch-details i { width: 14px; flex: 0 0 14px; margin-top: 3px; color: var(--gold-deep); }
    .branch-actions { display: flex; align-items: center; justify-content: space-between; margin-top: 19px; }
    .branch-actions .gold-link { font-size: .62rem; }
    .map-link { color: #8b8374; font-size: .78rem; }
    .map-placeholder { display: flex; align-items: center; justify-content: center; gap: 9px; margin: 26px 0 0; color: #89847c; font-size: .72rem; }
    .map-placeholder i { color: var(--gold-deep); }
    @media (max-width: 1199px) { .branch-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .branch-card:last-child { grid-column: 1 / -1; display: grid; grid-template-columns: .9fr 1.1fr; } .branch-card:last-child .branch-image { height: 100%; aspect-ratio: 4 / 5; } }
    @media (max-width: 650px) { .section-heading { display: block; } .section-heading .section-copy { margin: 0; } .branch-grid { grid-template-columns: 1fr; } .branch-card:last-child { display: block; grid-column: auto; } .branch-card:last-child .branch-image { width: 100%; height: auto; aspect-ratio: 4 / 5; } }
  `],
})
export class BranchesSectionComponent {
  readonly branches = salonBranches;
}