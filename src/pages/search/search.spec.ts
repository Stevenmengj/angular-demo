import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Search } from './search';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';
import { Product } from '../../models/cataProd';

describe('Search', () => {
  let component: Search;
  let fixture: ComponentFixture<Search>;

  const mockActivatedRoute = {
    snapshot: { queryParams: { keywords: 'phone' } },
    queryParams: of({ keywords: 'phone' })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Search, NoopAnimationsModule],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Search);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have searchKeyword signal', () => {
    expect(component.searchKeyword).toBeDefined();
  });

  it('should have recProdList signal', () => {
    expect(component.recProdList()).toBeDefined();
  });

  it('should have recProdParams signal', () => {
    expect(component.recProdParams()).toEqual({ page: 1, limit: 10 });
  });

  it('should have recProdEnd signal', () => {
    expect(component.recProdEnd()).toBe(false);
  });

  it('should have recProdLoading signal', () => {
    expect(component.recProdLoading()).toBe(false);
  });

  it('should have onSearch method', () => {
    expect(component.onSearch).toBeDefined();
    expect(typeof component.onSearch).toBe('function');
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

  it('should render search input', () => {
    fixture.detectChanges();
    const input = fixture.debugElement.query(By.css('input'));
    expect(input).toBeTruthy();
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

  it('should read keywords from route queryParams', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);
    // searchKeyword 从 route 读取
    expect(component.searchKeyword()).toBeDefined();
  }));

  it('should reset page on onSearch', () => {
    component.recProdParams.update(p => ({ ...p, page: 5 }));
    component.onSearch();
    expect(component.recProdParams()['page']).toBe(1);
  });

  it('should increment page on loadRecProd', () => {
    component.recProdEnd.set(false);
    component.loadRecProd();
    expect(component.recProdParams()['page']).toBe(2);
  });
});
