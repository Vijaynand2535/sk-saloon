import { Component } from '@angular/core';

@Component({
  selector: 'app-about-section',
  standalone: true,
  template: `
    <section class="section about-section" id="about">
      <div class="container about-grid">
        <div class="about-visual">
          <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85" alt="Warm, carefully designed salon interior" loading="lazy" />
          <div class="image-caption"><span>THE SK EXPERIENCE</span><span>01 / 03</span></div>
          <div class="gold-frame"></div>
        </div>
        <div class="about-copy">
          <span class="section-kicker">A LITTLE ABOUT US</span>
          <h2 class="section-title">More than a salon.<br /><em>Your moment to shine.</em></h2>
          <p class="section-copy">SK Unisex Saloon is a place to pause, feel seen and leave feeling like yourself—only a little more confident. Our Pune salons bring hair, grooming and beauty together in an environment shaped by care and craft.</p>
          <p class="section-copy second-copy">From a fresh cut to the finishing touches for a special day, we believe the best style starts with listening. Our team is here to make every visit feel personal.</p>
          <div class="about-values">
            <div><span class="value-icon"><i class="fa-regular fa-gem"></i></span><span><b>Thoughtful craft</b><small>Care in every detail</small></span></div>
            <div><span class="value-icon"><i class="fa-solid fa-leaf"></i></span><span><b>Made for you</b><small>Your style, your way</small></span></div>
          </div>
          <a href="#services" class="gold-link">Discover our approach <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
      <div class="container mission-row"><div><span>OUR MISSION</span><p>To create a welcoming salon experience where everyone can explore their style with confidence.</p></div><div><span>OUR VISION</span><p>To be Pune’s trusted destination for considered beauty, grooming and personal expression.</p></div></div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .about-grid { display: grid; grid-template-columns: 1.04fr .96fr; align-items: center; gap: clamp(48px, 9vw, 130px); }
    .about-visual { position: relative; padding: 0 22px 22px 0; }
    .about-visual { overflow: visible; }
    .about-visual img { width: 100%; height: 535px; object-fit: cover; object-position: center; transition: transform .7s cubic-bezier(.2,.65,.25,1), filter .5s ease; }
    @media (hover: hover) and (pointer: fine) { .about-visual:hover img { transform: translate(-5px, -5px); filter: saturate(1.08); } }
    .gold-frame { position: absolute; z-index: -1; top: 23px; right: 0; bottom: 0; left: 23px; border: 1px solid var(--gold); }
    .image-caption { position: absolute; right: 22px; bottom: 22px; left: 0; display: flex; justify-content: space-between; background: rgba(17,17,17,.84); color: white; padding: 14px 18px; font-size: .59rem; letter-spacing: .15em; }
    .image-caption span:last-child { color: var(--gold); }
    .about-copy { padding: 16px 0; }
    .section-title em { color: var(--gold-deep); font-weight: 400; }
    .second-copy { margin-top: 12px; }
    .about-values { display: flex; flex-wrap: wrap; gap: 35px; margin: 27px 0 27px; }
    .about-values > div { display: flex; align-items: center; gap: 12px; }
    .value-icon { display: grid; width: 44px; height: 44px; place-items: center; border: 1px solid var(--gold); color: var(--gold-deep); }
    .about-values b, .about-values small { display: block; }
    .about-values b { color: var(--ink); font-family: var(--serif); font-size: .97rem; font-weight: 500; }
    .about-values small { margin-top: 3px; color: #88837b; font-size: .69rem; }
    .mission-row { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; margin-top: 90px; border-top: 1px solid var(--line); padding-top: 30px; }
    .mission-row span { color: var(--gold-deep); font-size: .65rem; font-weight: 700; letter-spacing: .18em; }
    .mission-row p { max-width: 460px; margin: 10px 0 0; color: #56524d; font-family: var(--serif); font-size: 1.27rem; line-height: 1.5; }
    @media (max-width: 767px) { .about-grid { grid-template-columns: 1fr; gap: 39px; } .about-visual img { height: 410px; } .about-copy { padding: 0; } .mission-row { grid-template-columns: 1fr; gap: 24px; margin-top: 58px; } .mission-row p { font-size: 1.15rem; } }
  `],
})
export class AboutSectionComponent {}