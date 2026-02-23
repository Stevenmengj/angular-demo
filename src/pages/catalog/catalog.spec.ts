import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CatalogPage } from './catalog';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { By } from '@angular/platform-browser';
import { Product } from '../../models/cataProd';

describe('CatalogPage', () => {
  let component: CatalogPage;
  let fixture: ComponentFixture<CatalogPage>;

  const mockActivatedRoute = {
    params: of({ category: 'test' }),
    snapshot: { params: { category: 'test' } }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogPage],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CatalogPage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have routeCategory signal', () => {
    expect(component.routeCategory).toBeDefined();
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

  it('should have loadRecProd method', () => {
    expect(component.loadRecProd).toBeDefined();
    expect(typeof component.loadRecProd).toBe('function');
  });

  it('should render top-nav', () => {
    fixture.detectChanges();
    const topNav = fixture.debugElement.query(By.css('top-nav'));
    expect(topNav).toBeTruthy();
  });

  it('should render rec-list', () => {
    fixture.detectChanges();
    const recList = fixture.debugElement.query(By.css('rec-list'));
    expect(recList).toBeTruthy();
  });

  it('should render infinite-load', () => {
    fixture.detectChanges();
    const infiniteLoad = fixture.debugElement.query(By.css('infinite-load'));
    expect(infiniteLoad).toBeTruthy();
  });

  it('should update routeCategory when route changes', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    expect(component.routeCategory()).toBe('test');
  }));
});
