import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cart } from './cart';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';

describe('Cart', () => {
  let component: Cart;
  let fixture: ComponentFixture<Cart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Cart);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render top-nav', () => {
    fixture.detectChanges();
    const topNav = fixture.debugElement.query(By.css('top-nav'));
    expect(topNav).toBeTruthy();
  });

  it('should render slide-tool', () => {
    fixture.detectChanges();
    const slideTool = fixture.debugElement.query(By.css('slide-tool'));
    expect(slideTool).toBeTruthy();
  });

  it('should render common-footer', () => {
    fixture.detectChanges();
    const footer = fixture.debugElement.query(By.css('common-footer'));
    expect(footer).toBeTruthy();
  });

  it('should have cart container', () => {
    fixture.detectChanges();
    const container = fixture.debugElement.query(By.css('.cart-container, main'));
    expect(container).toBeTruthy();
  });
});
