import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { salonBranches } from '../../data/salon-data';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="section contact-section" id="contact">
      <div class="container">
        <div class="section-heading"><div><span class="section-kicker">WE’RE HERE FOR YOU</span><h2 class="section-title">Let’s talk <em>style.</em></h2></div><p class="section-copy">Have a question? Reach out to the branch you’d like to visit, or leave a message below.</p></div>
        <div class="contact-layout">
          <div class="contact-details">
            <h3>Find your nearest salon</h3>
            @for (branch of branches; track branch.name; let index = $index) {
              <a class="contact-branch" [href]="'#branch-' + (index + 1)"><span class="contact-pin"><i class="fa-solid fa-location-dot"></i></span><span><b>{{ branch.name }}</b><small>{{ branch.address }}</small></span><i class="fa-solid fa-arrow-right branch-arrow"></i></a>
            }
            <div class="contact-quick"><span><i class="fa-solid fa-phone"></i> Phone</span><b>9922894969 / 9922924114</b></div>
            <div class="contact-quick"><span><i class="fa-regular fa-envelope"></i> Email</span><b>[Add salon email address]</b></div>
            <a class="whatsapp-link" href="https://wa.me/919922924114" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp</a>
          </div>
          <div class="contact-form-panel">
            @if (messageSent) {
              <div class="contact-success" role="status"><i class="fa-regular fa-circle-check"></i><h3>Message preview complete</h3><p>Your message has not been transmitted or saved. Please contact a branch directly once contact details are available.</p><button type="button" (click)="messageSent = false">Write another message</button></div>
            } @else {
              <form [formGroup]="contactForm" (ngSubmit)="submitMessage()" novalidate>
                <span class="form-overline">SEND US A NOTE</span>
                <label class="field"><span>Your name *</span><input type="text" formControlName="name" autocomplete="name" placeholder="Your full name" /><small class="error" *ngIf="contactForm.controls.name.touched && contactForm.controls.name.invalid">Please enter your name.</small></label>
                <label class="field"><span>Email address *</span><input type="email" formControlName="email" autocomplete="email" placeholder="you@example.com" /><small class="error" *ngIf="contactForm.controls.email.touched && contactForm.controls.email.invalid">Enter a valid email address.</small></label>
                <label class="field"><span>How can we help? *</span><textarea rows="4" formControlName="message" placeholder="Tell us a little about your enquiry"></textarea><small class="error" *ngIf="contactForm.controls.message.touched && contactForm.controls.message.invalid">Please add a short message.</small></label>
                <button type="submit" class="btn-gold">Preview message <i class="fa-solid fa-arrow-right"></i></button>
                <p class="form-disclaimer">This demo form does not send or store your message.</p>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; background: var(--cream); }
    .section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 38px; }
    .section-heading .section-copy { max-width: 440px; margin-bottom: 8px; }
    .section-title em { color: var(--gold-deep); font-weight: 400; }
    .contact-layout { display: grid; grid-template-columns: 1fr .9fr; gap: clamp(35px, 7vw, 95px); }
    .contact-details h3 { margin: 0 0 15px; color: var(--ink); font-family: var(--serif); font-size: 1.4rem; font-weight: 500; }
    .contact-branch { display: flex; align-items: center; gap: 14px; border-bottom: 1px solid #e1ddd4; padding: 15px 0; text-decoration: none; }
    .contact-pin { display: grid; width: 38px; height: 38px; flex: 0 0 38px; place-items: center; border: 1px solid var(--gold); color: var(--gold-deep); }
    .contact-branch b, .contact-branch small { display: block; }
    .contact-branch b { color: #292723; font-family: var(--serif); font-size: .98rem; font-weight: 500; }
    .contact-branch small { margin-top: 4px; color: #817c72; font-size: .7rem; }
    .branch-arrow { margin-left: auto; color: var(--gold-deep); font-size: .72rem; transition: transform .2s; }
    .contact-branch:hover .branch-arrow { transform: translateX(4px); }
    .contact-quick { display: flex; justify-content: space-between; gap: 12px; border-bottom: 1px solid #e1ddd4; padding: 13px 0; font-size: .75rem; }
    .contact-quick span { color: #77736b; }
    .contact-quick span i { width: 18px; color: var(--gold-deep); }
    .contact-quick b { color: #4c4841; font-weight: 500; text-align: right; }
    .whatsapp-link { display: inline-flex; align-items: center; gap: 9px; margin-top: 19px; color: #6b6b5d; font-size: .75rem; text-decoration: none; }
    .whatsapp-link i { color: #4f845d; font-size: 1.08rem; }
    .contact-form-panel { background: white; padding: clamp(22px, 4vw, 39px); }
    .form-overline { display: block; margin-bottom: 22px; color: var(--gold-deep); font-size: .67rem; font-weight: 700; letter-spacing: .16em; }
    .field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 17px; }
    .field > span { color: #45413c; font-size: .7rem; font-weight: 600; }
    .field input, .field textarea { width: 100%; border: 1px solid #e3e0da; border-radius: 0; outline: 0; padding: 12px; color: #333; font-size: .75rem; }
    .field input { min-height: 45px; }
    .field textarea { resize: vertical; }
    .field input:focus, .field textarea:focus { border-color: #bd9b5a; box-shadow: 0 0 0 2px rgba(201,164,92,.12); }
    .error { color: #a34134; font-size: .63rem; }
    .form-disclaimer { margin: 11px 0 0; color: #89847c; font-size: .62rem; }
    .contact-success { display: flex; min-height: 350px; flex-direction: column; align-items: flex-start; justify-content: center; }
    .contact-success > i { color: var(--gold-deep); font-size: 2rem; }
    .contact-success h3 { margin: 17px 0 8px; color: #111; font-family: var(--serif); font-size: 1.7rem; font-weight: 500; }
    .contact-success p { color: #77736b; font-size: .8rem; line-height: 1.7; }
    .contact-success button { border: 0; background: transparent; color: var(--gold-deep); padding: 0; font-size: .75rem; text-decoration: underline; }
    @media (max-width: 767px) { .section-heading { display: block; } .section-heading .section-copy { margin: 0; } .contact-layout { grid-template-columns: 1fr; } }
  `],
})
export class ContactSectionComponent {
  private readonly formBuilder = inject(FormBuilder);
  readonly branches = salonBranches;
  messageSent = false;

  readonly contactForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  submitMessage(): void {
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid) return;
    this.messageSent = true;
  }
}