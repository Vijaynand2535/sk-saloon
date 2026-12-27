import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';

const salonPhoto = (id: string) => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=90`,
  srcset: [960, 1440, 2000, 2400]
    .map((width) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${width < 1200 ? 85 : 90} ${width}w`)
    .join(', '),
});

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-photo" aria-hidden="true">
        <img
          [src]="slides[slideIndex()].src"
          [srcset]="slides[slideIndex()].srcset"
          sizes="100vw"
          [class.slide-change]="isChanging()"
          alt=""
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div class="hero-shade" aria-hidden="true"></div>

      <div class="hero-inner">
        <div class="hero-copy">
          <span class="hero-kicker"><span class="kicker-rule"></span> PUNE · MAHARASHTRA <span class="kicker-dot"></span> HAIR · BEAUTY · GROOMING</span>
          <h1 id="hero-title"><span class="brand-initials">SK</span><span>UNISEX</span><em>SALOON</em></h1>
          <h2 class="hero-tagline">Where style meets confidence.</h2>
          <p>Make a little time for yourself. Discover thoughtful hair, beauty and grooming, delivered with warmth and care.</p>
          <div class="hero-actions">
            <a class="btn-gold" href="#booking">Book your visit <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
            <a class="hero-secondary" href="#services">Explore services <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="hero-signature">
            <span class="signature-mark"><i class="fa-solid fa-scissors" aria-hidden="true"></i></span>
            <span><strong>Three Pune branches</strong><small>One signature SK welcome</small></span>
          </div>
        </div>
      </div>

      <div class="hero-seal" aria-hidden="true"><span>STYLE</span><b>SK</b><span>CONFIDENCE</span></div>
      <button class="hero-next" type="button" (click)="showNext()" aria-label="Show next salon photo" title="Next photo">
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
      <div class="hero-caption">
        <span>{{ slides[slideIndex()].caption }}</span>
        <div class="hero-controls" role="group" aria-label="Salon photo slideshow controls">
          @for (slide of slides; track slide.src; let index = $index) {
            <button class="slide-dot" type="button" [class.active]="slideIndex() === index" (click)="showSlide(index)" [attr.aria-label]="'Show photo ' + (index + 1)" [attr.aria-pressed]="slideIndex() === index"></button>
          }
          <button class="play-toggle" type="button" (click)="toggleRotation()" [attr.aria-label]="isRotating() ? 'Pause photo slideshow' : 'Play photo slideshow'" [attr.title]="isRotating() ? 'Pause slideshow' : 'Play slideshow'">
            <i [class]="isRotating() ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .hero { position: relative; display: flex; min-height: clamp(660px, calc(100svh - 32px), 900px); align-items: center; overflow: hidden; isolation: isolate; background: #29251f; color: #fff; }
    .hero-photo, .hero-shade { position: absolute; inset: 0; }
    .hero-photo { z-index: -3; overflow: hidden; background: #51483d; }
    .hero-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 43%; }
    .hero-photo img.slide-change { animation: slide-fade .5s ease-in-out both; }
    .hero-shade { z-index: -2; background: linear-gradient(90deg, rgba(20,18,15,.89) 0%, rgba(25,22,18,.78) 34%, rgba(25,22,18,.4) 62%, rgba(25,22,18,.12) 100%), linear-gradient(0deg, rgba(18,16,13,.54) 0%, transparent 28%, transparent 75%, rgba(18,16,13,.16) 100%); }
    .hero-inner { width: min(100%, 1440px); margin: 0 auto; padding: 80px clamp(38px, 8vw, 120px) 120px; }
    .hero-copy { width: min(100%, 710px); animation: copy-enter .8s .12s both; }
    .hero-kicker { display: flex; align-items: center; gap: 11px; color: #e4d8c3; font-size: .62rem; font-weight: 600; letter-spacing: .19em; }
    .kicker-rule { width: 33px; height: 1px; background: var(--gold); }
    .kicker-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--gold); }
    h1 { margin: 32px 0 15px; color: #fff; font-family: var(--serif); font-size: clamp(4.6rem, 9vw, 8.4rem); font-weight: 400; letter-spacing: -.065em; line-height: .79; text-shadow: 0 3px 32px rgba(0,0,0,.16); }
    h1 span, h1 em { display: block; }
    h1 .brand-initials { margin-bottom: 9px; color: #d8bd8a; font-size: .46em; font-weight: 500; letter-spacing: .13em; line-height: 1; }
    h1 em { margin-top: 9px; color: #d8bd8a; font-size: .88em; font-weight: 400; }
    .hero-tagline { margin: 27px 0 11px; color: #fff; font-family: var(--serif); font-size: clamp(1.2rem, 2.1vw, 1.7rem); font-style: italic; font-weight: 400; }
    .hero-copy p { max-width: 480px; margin: 0; color: rgba(255,255,255,.78); font-size: .92rem; line-height: 1.85; }
    .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 27px; margin-top: 30px; }
    .hero-actions .btn-gold { min-height: 54px; }
    .hero-secondary { display: inline-flex; align-items: center; gap: 10px; color: #fff; font-size: .68rem; font-weight: 700; letter-spacing: .09em; text-decoration: none; text-transform: uppercase; transition: color .25s ease, gap .25s ease; }
    .hero-secondary i { color: var(--gold); }
    .hero-secondary:hover { gap: 15px; color: #e3ca98; }
    .hero-signature { display: flex; align-items: center; gap: 13px; border-top: 1px solid rgba(255,255,255,.28); margin-top: 46px; padding-top: 17px; }
    .signature-mark { display: grid; width: 40px; height: 40px; place-items: center; border: 1px solid rgba(216,189,138,.8); color: #e0c48e; }
    .hero-signature strong, .hero-signature small { display: block; }
    .hero-signature strong { color: #fff; font-family: var(--serif); font-size: .91rem; font-weight: 500; }
    .hero-signature small { margin-top: 3px; color: rgba(255,255,255,.65); font-size: .64rem; }
    .hero-seal { position: absolute; right: clamp(42px, 8vw, 118px); bottom: 100px; display: flex; width: 118px; height: 118px; flex-direction: column; align-items: center; justify-content: center; border: 1px solid rgba(235,221,193,.75); border-radius: 50%; background: rgba(41,37,31,.38); color: white; backdrop-filter: blur(4px); transition: transform .4s ease, background .4s ease, border-color .4s ease; }
    .hero-seal::after { position: absolute; inset: 5px; border: 1px solid rgba(235,221,193,.42); border-radius: 50%; content: ''; }
    .hero-seal b { font-family: var(--serif); font-size: 2.1rem; font-weight: 400; line-height: 1.05; }
    .hero-seal span { font-size: .45rem; letter-spacing: .18em; }
    .hero-next { position: absolute; z-index: 3; top: 50%; right: clamp(24px, 5vw, 72px); display: grid; width: 54px; height: 54px; place-items: center; transform: translateY(-50%); border: 1px solid rgba(235,221,193,.72); border-radius: 50%; background: rgba(41,37,31,.45); color: #f1dfb9; cursor: pointer; backdrop-filter: blur(4px); transition: transform .22s ease, background .22s ease, color .22s ease; }
    .hero-next:hover { transform: translateY(-50%) translateX(3px); background: var(--gold); color: var(--ink); }
    .hero-next:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
    .hero-caption { position: absolute; right: clamp(38px, 8vw, 120px); bottom: 28px; left: clamp(38px, 8vw, 120px); display: flex; align-items: center; justify-content: space-between; color: rgba(255,255,255,.8); font-size: .56rem; letter-spacing: .17em; }
    .hero-controls { display: flex; align-items: center; gap: 4px; }
    .slide-dot, .play-toggle { display: grid; width: 35px; height: 35px; flex: 0 0 35px; place-items: center; border: 0; background: transparent; color: #fff; cursor: pointer; }
    .slide-dot::before { width: 10px; height: 3px; background: rgba(255,255,255,.55); content: ''; transition: width .25s ease, background .25s ease; }
    .slide-dot.active::before { width: 22px; background: var(--gold); }
    .play-toggle { margin-left: 6px; color: var(--gold); font-size: .65rem; }
    .slide-dot:focus-visible, .play-toggle:focus-visible { outline: 1px solid var(--gold); outline-offset: -3px; }
    @media (hover: hover) and (pointer: fine) { .hero:hover .hero-seal { transform: rotate(7deg); border-color: var(--gold); background: rgba(41,37,31,.6); } }
    @keyframes copy-enter { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
    @keyframes slide-fade { from { opacity: .4; } to { opacity: 1; } }
    @media (max-width: 900px) {
      .hero { min-height: clamp(660px, calc(100svh - 76px), 900px); }
      .hero-inner { padding-right: 52px; padding-left: 52px; }
      .hero-copy { max-width: 660px; }
      .hero-seal { right: 52px; bottom: 94px; width: 98px; height: 98px; }
      .hero-seal b { font-size: 1.8rem; }
      .hero-next { right: 22px; }
      .hero-caption { right: 52px; left: 52px; }
    }
    @media (max-width: 600px) {
      .hero { min-height: max(690px, calc(100svh - 70px)); align-items: flex-end; }
      .hero-photo img { object-position: 57% center; }
      .hero-shade { background: linear-gradient(90deg, rgba(20,18,15,.81), rgba(25,22,18,.5) 75%, rgba(25,22,18,.28)), linear-gradient(0deg, rgba(18,16,13,.72), rgba(18,16,13,.08) 80%); }
      .hero-inner { padding: 80px 25px 143px; }
      .hero-kicker { flex-wrap: wrap; gap: 8px; font-size: .52rem; letter-spacing: .14em; }
      .kicker-rule { width: 23px; }
      h1 { margin: 27px 0 12px; font-size: clamp(4rem, 17vw, 6.3rem); }
      h1 .brand-initials { font-size: .42em; }
      .hero-tagline { margin-top: 22px; font-size: 1.22rem; }
      .hero-copy p { max-width: 420px; font-size: .84rem; }
      .hero-actions { align-items: flex-start; flex-direction: column; gap: 19px; margin-top: 24px; }
      .hero-signature { margin-top: 25px; }
      .hero-seal { top: 28px; right: 25px; bottom: auto; width: 82px; height: 82px; }
      .hero-seal b { font-size: 1.5rem; }
      .hero-seal span { font-size: .38rem; }
      .hero-next { top: 42%; right: 14px; width: 44px; height: 44px; }
      .hero-caption { right: 25px; bottom: 15px; left: 25px; gap: 8px; font-size: .48rem; }
      .slide-dot, .play-toggle { width: 30px; height: 34px; flex-basis: 30px; }
    }
    @media (max-width: 360px) {
      .hero-inner { padding-right: 19px; padding-left: 19px; }
      .hero-caption { right: 19px; left: 19px; }
      .hero-seal { right: 19px; }
      .hero-next { right: 9px; }
      .hero-actions .btn-gold { padding-right: 17px; padding-left: 17px; font-size: .65rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .hero-copy, .hero-photo img { animation: none; }
      .hero-seal { transition: none; }
      .hero-photo img.slide-change { animation: none; }
      .slide-dot::before { transition: none; }
    }
  `],
})
export class HeroSectionComponent {
  private readonly destroyRef = inject(DestroyRef);
  readonly slides = [
    { ...salonPhoto('photo-1503951914875-452162b0f3f1'), caption: 'THE GENTLEMEN’S GROOMING EXPERIENCE' },
    { ...salonPhoto('photo-1562322140-8baeececf3df'), caption: 'BEAUTY, CARE AND A LITTLE TIME FOR YOU.' },
    { ...salonPhoto('photo-1622286342621-4bd786c2447c'), caption: 'CRAFTED CUTS. CONFIDENT STYLE.' },
    { ...salonPhoto('photo-1522337360788-8b13dee7a37e'), caption: 'BEAUTY THAT FEELS LIKE YOU.' },
    { ...salonPhoto('photo-1599351431202-1e0f0137899a'), caption: 'GOOD STYLE STARTS WITH CARE.' },
  ];
  readonly slideIndex = signal(0);
  readonly isChanging = signal(false);
  readonly isRotating = signal(true);
  private rotationTimer?: number;
  private transitionTimer?: number;

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.isRotating.set(false);
        return;
      }
      this.startRotation();
    });

    this.destroyRef.onDestroy(() => {
      if (this.rotationTimer !== undefined) window.clearInterval(this.rotationTimer);
      if (this.transitionTimer !== undefined) window.clearTimeout(this.transitionTimer);
    });
  }

  showSlide(index: number): void {
    if (index === this.slideIndex()) return;
    this.slideIndex.set(index);
    this.isChanging.set(true);
    if (this.transitionTimer !== undefined) window.clearTimeout(this.transitionTimer);
    this.transitionTimer = window.setTimeout(() => this.isChanging.set(false), 900);
    if (this.isRotating()) this.startRotation();
  }

  showNext(): void {
    this.showSlide((this.slideIndex() + 1) % this.slides.length);
  }

  toggleRotation(): void {
    this.isRotating.update((rotating) => !rotating);
    if (this.isRotating()) this.startRotation();
    else if (this.rotationTimer !== undefined) window.clearInterval(this.rotationTimer);
  }

  private startRotation(): void {
    if (this.rotationTimer !== undefined) window.clearInterval(this.rotationTimer);
    this.rotationTimer = window.setInterval(() => {
      this.showSlide((this.slideIndex() + 1) % this.slides.length);
    }, 5000);
  }
}