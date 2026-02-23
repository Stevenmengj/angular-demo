import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotFoundPage } from './not-found';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

describe('NotFoundPage', () => {
  let component: NotFoundPage;
  let fixture: ComponentFixture<NotFoundPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundPage],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NotFoundPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render 404 error code', () => {
    fixture.detectChanges();
    const errorCode = fixture.debugElement.query(By.css('.error-code'));
    expect(errorCode).toBeTruthy();
    expect(errorCode.nativeElement.textContent).toContain('404');
  });

  it('should render error title', () => {
    fixture.detectChanges();
    const errorTitle = fixture.debugElement.query(By.css('.error-title'));
    expect(errorTitle).toBeTruthy();
    expect(errorTitle.nativeElement.textContent).toContain('Page Not Found');
  });

  it('should render error message', () => {
    fixture.detectChanges();
    const errorMessage = fixture.debugElement.query(By.css('.error-message'));
    expect(errorMessage).toBeTruthy();
  });

  it('should render home link', () => {
    fixture.detectChanges();
    const homeLink = fixture.debugElement.query(By.css('.home-link'));
    expect(homeLink).toBeTruthy();
    expect(homeLink.attributes['routerLink']).toBe('/');
  });

  it('should render top-nav', () => {
    fixture.detectChanges();
    const topNav = fixture.debugElement.query(By.css('top-nav'));
    expect(topNav).toBeTruthy();
  });

  it('should render common-footer', () => {
    fixture.detectChanges();
    const footer = fixture.debugElement.query(By.css('common-footer'));
    expect(footer).toBeTruthy();
  });

  it('should have not-found container', () => {
    fixture.detectChanges();
    const container = fixture.debugElement.query(By.css('.not-found-container'));
    expect(container).toBeTruthy();
  });

  it('should have not-found content', () => {
    fixture.detectChanges();
    const content = fixture.debugElement.query(By.css('.not-found-content'));
    expect(content).toBeTruthy();
  });
});
