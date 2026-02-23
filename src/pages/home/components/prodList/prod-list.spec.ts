import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProdList } from './prod-list';
import { By } from '@angular/platform-browser';
import { ComponentRef } from '@angular/core';

describe('ProdList', () => {
  let component: ProdList;
  let fixture: ComponentFixture<ProdList>;
  let componentRef: ComponentRef<ProdList>;

  const mockProdList = [
    {
      "id": 1,
      "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      "price": 109.95,
      "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      "category": "men's clothing",
      "image": "",
      "rating": {
        "rate": 3.9,
        "count": 120
      }
    },
    {
      "id": 2,
      "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      "price": 109.95,
      "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      "category": "men's clothing",
      "image": "",
      "rating": {
        "rate": 3.9,
        "count": 120
      }
    },
    {
      "id": 3,
      "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      "price": 109.95,
      "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      "category": "men's clothing",
      "image": "",
      "rating": {
        "rate": 3.9,
        "count": 120
      }
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdList]
    }).compileComponents();

    fixture = TestBed.createComponent(ProdList);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.prodList()).toEqual([]);
    expect(component.title()).toBe('');
    expect(component.count()).toBe(3);
    expect(component.showName()).toBe(true);
  });

  it('should accept prodList input', () => {
    componentRef.setInput('prodList', mockProdList);
    fixture.detectChanges();
    
    expect(component.prodList()).toEqual(mockProdList);
    expect(component.prodList().length).toBe(3);
  });

  it('should accept title input', () => {
    componentRef.setInput('title', 'Test Title');
    fixture.detectChanges();
    
    expect(component.title()).toBe('Test Title');
  });

  it('should accept count input', () => {
    componentRef.setInput('count', 6);
    fixture.detectChanges();
    
    expect(component.count()).toBe(6);
  });

  it('should accept showName input', () => {
    componentRef.setInput('showName', false);
    fixture.detectChanges();
    
    expect(component.showName()).toBe(false);
  });

  it('should emit prodClick event', () => {
    const emitSpy = vi.spyOn(component.prodClick, 'emit');
    const product = mockProdList[0];
    
    component.onProdClick(product);
    expect(emitSpy).toHaveBeenCalledWith(product);
  });

  it('should render box title', () => {
    componentRef.setInput('title', 'Test Title');
    fixture.detectChanges();
    
    const titleElement = fixture.debugElement.query(By.css('.box-title'));
    expect(titleElement).toBeTruthy();
  });

  it('should render prod items', () => {
    componentRef.setInput('prodList', mockProdList);
    componentRef.setInput('count', 3);
    fixture.detectChanges();
    
    const items = fixture.debugElement.queryAll(By.css('.prod-item'));
    expect(items.length).toBe(3);
  });
});
