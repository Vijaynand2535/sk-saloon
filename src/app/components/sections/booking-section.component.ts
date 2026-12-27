import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { salonBranches, salonServices } from '../../data/salon-data';

@Component({
  selector: 'app-booking-section',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="section booking-section" id="booking">
      <div class="container booking-layout">
        <div class="booking-intro"><span class="section-kicker">LET’S MAKE TIME FOR YOU</span><h2 class="section-title">Your next good<br /><em>hair day starts here.</em></h2><p class="section-copy">Tell us what you have in mind. This form is a frontend preview only—your request is not sent or saved. Please contact your selected branch to confirm an appointment.</p><div class="booking-aside"><i class="fa-regular fa-calendar-check"></i><span><b>Choose a time that suits you</b><small>Our team will be happy to help confirm availability.</small></span></div></div>
        <div class="booking-panel">
          @if (submitted) {
            <div class="success-state" role="status"><span class="success-icon"><i class="fa-solid fa-check"></i></span><span class="section-kicker">REQUEST PREVIEW COMPLETE</span><h3>Thank you, {{ bookingForm.controls.name.value }}.</h3><p>Your appointment request has not been sent or saved. Please call your chosen branch to confirm availability.</p><button type="button" class="gold-link" (click)="submitted = false">Make another request <i class="fa-solid fa-arrow-right"></i></button></div>
          } @else {
            <form [formGroup]="bookingForm" (ngSubmit)="submitBooking()" novalidate>
              <div class="form-heading"><span>APPOINTMENT ENQUIRY</span><small>Fields marked * are required</small></div>
              <div class="form-grid">
                <label class="field"><span>Customer name *</span><input type="text" formControlName="name" autocomplete="name" placeholder="Your full name" /><small class="error" *ngIf="bookingForm.controls.name.touched && bookingForm.controls.name.invalid">Please enter your name.</small></label>
                <label class="field"><span>Mobile number *</span><input type="tel" formControlName="mobile" autocomplete="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" /><small class="error" *ngIf="bookingForm.controls.mobile.touched && bookingForm.controls.mobile.invalid">Enter a valid 10-digit Indian mobile number.</small></label>
                <label class="field"><span>Select branch *</span><select formControlName="branch"><option value="">Choose a Pune branch</option>@for (branch of branches; track branch.name) { <option [value]="branch.name">{{ branch.name }}</option> }</select><small class="error" *ngIf="bookingForm.controls.branch.touched && bookingForm.controls.branch.invalid">Please select a branch.</small></label>
                <label class="field"><span>Category *</span><select formControlName="category" (change)="onCategoryChange()"><option value="">Choose category</option><option value="Men">Men</option><option value="Women">Women</option></select><small class="error" *ngIf="bookingForm.controls.category.touched && bookingForm.controls.category.invalid">Please select a category.</small></label>
                <label class="field"><span>Select service *</span><select formControlName="service"><option value="">Choose a service</option>@for (service of availableServices; track service.name) { <option [value]="service.name">{{ service.name }}</option> }</select><small class="error" *ngIf="bookingForm.controls.service.touched && bookingForm.controls.service.invalid">Please select a service.</small></label>
                <label class="field"><span>Appointment date *</span><input type="date" formControlName="date" [min]="minimumDate" /><small class="error" *ngIf="bookingForm.controls.date.touched && bookingForm.controls.date.invalid">Please choose today or a future date.</small></label>
                <label class="field"><span>Preferred time *</span><select formControlName="time"><option value="">Choose preferred time</option><option>Morning · 9 am–12 pm</option><option>Afternoon · 12 pm–4 pm</option><option>Evening · 4 pm–8 pm</option></select><small class="error" *ngIf="bookingForm.controls.time.touched && bookingForm.controls.time.invalid">Please choose a preferred time.</small></label>
                <label class="field field-message"><span>Additional message</span><textarea rows="3" formControlName="message" placeholder="Anything you’d like us to know?"></textarea></label>
              </div>
              <button class="btn-gold submit-button" type="submit">Preview appointment request <i class="fa-solid fa-arrow-right"></i></button>
              <p class="privacy-note"><i class="fa-solid fa-lock"></i> Frontend demonstration only. No personal details are stored or transmitted.</p>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; background: var(--ink); color: white; }
    .booking-layout { display: grid; grid-template-columns: .78fr 1.22fr; align-items: start; gap: clamp(40px, 8vw, 105px); }
    .booking-intro { position: sticky; top: 130px; padding-top: 25px; }
    .section-kicker { color: var(--gold); }
    .section-title { color: white; }
    .section-title em { color: var(--gold); font-weight: 400; }
    .section-copy { color: #aaa69f; }
    .booking-aside { display: flex; align-items: center; gap: 14px; border-top: 1px solid #383630; margin-top: 34px; padding-top: 20px; }
    .booking-aside > i { color: var(--gold); font-size: 1.3rem; }
    .booking-aside b, .booking-aside small { display: block; }
    .booking-aside b { font-family: var(--serif); font-size: .95rem; font-weight: 500; }
    .booking-aside small { margin-top: 4px; color: #98948c; font-size: .68rem; line-height: 1.5; }
    .booking-panel { background: white; color: var(--body); padding: clamp(22px, 4vw, 42px); }
    .form-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1px solid #e9e6df; margin-bottom: 25px; padding-bottom: 16px; }
    .form-heading span { color: var(--ink); font-size: .69rem; font-weight: 700; letter-spacing: .16em; }
    .form-heading small { color: #8a857b; font-size: .63rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 16px; }
    .field { display: flex; min-width: 0; flex-direction: column; gap: 8px; }
    .field > span { color: #45413c; font-size: .7rem; font-weight: 600; }
    .field input, .field select, .field textarea { width: 100%; min-height: 46px; border: 1px solid #e3e0da; border-radius: 0; outline: 0; background: white; color: #333; padding: 11px 12px; font-size: .75rem; transition: border-color .2s, box-shadow .2s; }
    .field textarea { min-height: 92px; resize: vertical; }
    .field input:focus, .field select:focus, .field textarea:focus { border-color: #bd9b5a; box-shadow: 0 0 0 2px rgba(201,164,92,.12); }
    .field input::placeholder, .field textarea::placeholder { color: #aaa69e; }
    .field-message { grid-column: 1 / -1; }
    .error { color: #a34134; font-size: .62rem; line-height: 1.4; }
    .submit-button { width: 100%; margin-top: 23px; }
    .privacy-note { display: flex; justify-content: center; gap: 7px; margin: 13px 0 0; color: #8b867d; font-size: .62rem; line-height: 1.5; text-align: center; }
    .privacy-note i { margin-top: 2px; color: var(--gold-deep); }
    .success-state { display: flex; min-height: 470px; flex-direction: column; align-items: flex-start; justify-content: center; }
    .success-icon { display: grid; width: 50px; height: 50px; place-items: center; border-radius: 50%; background: var(--cream); color: var(--gold-deep); }
    .success-state .section-kicker { margin-top: 26px; font-size: .62rem; }
    .success-state h3 { margin: 12px 0; color: var(--ink); font-family: var(--serif); font-size: 2rem; font-weight: 500; }
    .success-state p { max-width: 390px; color: #706b63; font-size: .85rem; line-height: 1.7; }
    .success-state .gold-link { border: 0; background: none; margin-top: 10px; padding: 0; }
    @media (max-width: 850px) { .booking-layout { grid-template-columns: 1fr; } .booking-intro { position: static; padding: 0; } .booking-intro .section-copy { max-width: 600px; } }
    @media (max-width: 540px) { .form-grid { grid-template-columns: 1fr; } .field-message { grid-column: auto; } .form-heading { align-items: flex-start; flex-direction: column; } }
  `],
})
export class BookingSectionComponent {
  private readonly formBuilder = inject(FormBuilder);
  readonly branches = salonBranches;
  readonly allServices = salonServices;
  readonly minimumDate = new Date().toISOString().slice(0, 10);
  submitted = false;
  private readonly notPastDate = (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return control.value >= this.minimumDate ? null : { pastDate: true };
  };

  readonly bookingForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    branch: ['', Validators.required],
    category: ['', Validators.required],
    service: ['', Validators.required],
    date: ['', [Validators.required, this.notPastDate]],
    time: ['', Validators.required],
    message: ['', Validators.maxLength(500)],
  });

  get availableServices() {
    const category = this.bookingForm.controls.category.value;
    return this.allServices.filter((service) => service.category === category);
  }

  onCategoryChange(): void {
    this.bookingForm.controls.service.reset('');
  }

  submitBooking(): void {
    this.bookingForm.markAllAsTouched();
    if (this.bookingForm.invalid) return;
    this.submitted = true;
  }

}