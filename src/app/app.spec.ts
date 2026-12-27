import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should keep the desktop sidebar closed on initial load', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance.sidebarOpen).toBe(false);
    fixture.detectChanges();
    const openButton = fixture.nativeElement.querySelector('.desktop-open-toggle') as HTMLButtonElement;
    expect(openButton.hidden).toBe(false);
  });

  it('should render the salon homepage', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('SK');
    expect(compiled.textContent).toContain('Where Style Meets Confidence.');
    expect(compiled.textContent).toContain('SK UNISEX SALOON');
  });
});
