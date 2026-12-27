import { Component } from '@angular/core';
import { teamMembers } from '../../data/salon-data';

@Component({
  selector: 'app-team-section',
  standalone: true,
  template: `
    <section class="section section-cream team-section" id="team">
      <div class="container">
        <div class="section-heading"><div><span class="section-kicker">THE PEOPLE BEHIND THE LOOK</span><h2 class="section-title">Good hands.<br /><em>Good energy.</em></h2></div><p class="section-copy">Meet the creative professionals who make every visit feel personal. Profile names and experience are placeholders, ready for your team details.</p></div>
        <div class="team-grid">
          @for (member of team; track $index) {
            <article class="team-card"><div class="team-image"><img [src]="member.image" [alt]="member.name + ', salon stylist'" loading="lazy" /><span>0{{ $index + 1 }}</span></div><div class="team-info"><h3>{{ member.name }}</h3><p>{{ member.speciality }}</p><small>{{ member.experience }}</small></div></article>
          }
        </div>
      </div>
    </section>
    <section class="stories-strip" aria-label="Client stories"><div class="container stories-inner"><span class="quote-mark">“</span><div><span class="section-kicker">A NOTE FROM OUR SALON</span><h2>Every visit starts with listening.</h2><p>Client stories will be shared here once approved by our guests.</p></div><span class="stories-flourish">SK <i>✳</i></span></div></section>
  `,
  styles: [`
    :host { display: block; }
    .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 37px; }
    .section-heading .section-copy { max-width: 405px; margin-bottom: 8px; }
    .section-title em { color: var(--gold-deep); font-weight: 400; }
    .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 23px; }
    .team-card { background: white; padding: 22px 14px 18px; text-align: center; transition: transform .35s ease, box-shadow .35s ease; }
    .team-image { position: relative; width: min(100%, 232px); aspect-ratio: 1; overflow: hidden; border: 5px solid var(--cream); border-radius: 50%; outline: 1px solid var(--gold); outline-offset: 4px; background: #e5e0d7; margin: 0 auto 21px; }
    .team-image img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.82); transition: transform .5s ease; }
    .team-card:hover img { transform: scale(1.045); }
    @media (hover: hover) and (pointer: fine) { .team-card:hover { transform: translateY(-4px); box-shadow: 0 14px 32px rgba(41,37,31,.11); } }
    .team-image span { position: absolute; right: 10px; bottom: 10px; display: grid; width: 34px; height: 34px; place-items: center; border: 1px solid rgba(255,255,255,.76); border-radius: 50%; background: rgba(41,37,31,.72); color: white; font-family: var(--serif); font-size: .9rem; }
    .team-info { padding: 0 5px; }
    .team-info h3 { margin: 0 0 5px; color: var(--ink); font-family: var(--serif); font-size: 1.3rem; font-weight: 500; }
    .team-info p { margin: 0; color: #8b7148; font-size: .75rem; }
    .team-info small { display: block; margin-top: 8px; color: #89847c; font-size: .66rem; }
    .stories-strip { background: #ebe5d9; }
    .stories-inner { display: flex; min-height: 235px; align-items: center; gap: 24px; }
    .quote-mark { color: #b89b69; font-family: var(--serif); font-size: 6rem; line-height: 1; }
    .stories-inner .section-kicker { font-size: .58rem; }
    .stories-inner h2 { margin: 9px 0 5px; color: var(--ink); font-family: var(--serif); font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 400; }
    .stories-inner p { margin: 0; color: #756f64; font-size: .8rem; }
    .stories-flourish { margin-left: auto; color: rgba(17,17,17,.25); font-family: var(--serif); font-size: 1.8rem; letter-spacing: .12em; }
    .stories-flourish i { color: var(--gold-deep); font-size: 1rem; font-style: normal; }
    @media (max-width: 767px) { .section-heading { display: block; } .section-heading .section-copy { margin: 0; } .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } .team-card { padding: 18px 10px 16px; } .team-image { width: min(100%, 196px); margin-bottom: 17px; } .team-info h3 { font-size: 1.03rem; } .team-info p { font-size: .65rem; } .stories-inner { min-height: 225px; gap: 13px; } .quote-mark { font-size: 4rem; } .stories-flourish { display: none; } }
    @media (max-width: 380px) { .team-grid { grid-template-columns: 1fr; } .team-image { width: min(75vw, 220px); } }
    @media (prefers-reduced-motion: reduce) { .team-card, .team-image img { transition: none; } }
  `],
})
export class TeamSectionComponent {
  readonly team = teamMembers;
}