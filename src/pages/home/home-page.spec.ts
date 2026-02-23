import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HomePage } from './home-page';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { Product } from '../../models/cataProd';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have bannerList signal', () => {
    expect(component.bannerList()).toBeDefined();
    expect(component.bannerList().length).toBeGreaterThan(0);
  });

  it('should have boxProdList signal', () => {
    expect(component.boxProdList()).toBeDefined();
  });

  it('should have recProdList signal', () => {
    expect(component.recProdList()).toBeDefined();
  });

  it('should have recProdParams signal', () => {
    expect(component.recProdParams()).toEqual({ page: 1, limit: 20 });
  });

  it('should have recProdEnd signal', () => {
    expect(component.recProdEnd()).toBe(false);
  });

  it('should have recProdLoading signal', () => {
    expect(component.recProdLoading()).toBe(false);
  });

  it('should compute freshDeal from boxProdList', () => {
    expect(component.freshDeal).toBeDefined();
  });

  it('should compute newBrand from boxProdList', () => {
    expect(component.newBrand).toBeDefined();
  });

  it('should compute discover from boxProdList', () => {
    expect(component.discover).toBeDefined();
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

  it('should have loadBoxProd method', () => {
    expect(component.loadBoxProd).toBeDefined();
    expect(typeof component.loadBoxProd).toBe('function');
  });

  it('should have loadRecProd method', () => {
    expect(component.loadRecProd).toBeDefined();
    expect(typeof component.loadRecProd).toBe('function');
  });

  it('should increment page after loadRecProd', fakeAsync(() => {
    component.recProdEnd.set(false);
    component.loadRecProd();
    tick();
    expect(component.recProdParams()['page']).toBe(2);
  }));
});
