import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecList } from './rec-list';
import { By } from '@angular/platform-browser';
import { ComponentRef } from '@angular/core';
import { Product } from '../../../../models/cataProd';

describe('RecList', () => {
  let component: RecList;
  let fixture: ComponentFixture<RecList>;
  let componentRef: ComponentRef<RecList>;

  const createMockProduct = (id: number, title: string, price: number): Product => ({
    id,
    title,
    description: `Description for ${title}`,
    category: 'test',
    price,
    discountPercentage: 0,
    rating: 4.5,
    stock: 100,
    tags: ['test'],
    brand: 'Test Brand',
    sku: `SKU-${id}`,
    weight: 1,
    dimensions: { width: 10, height: 10, depth: 10 },
    warrantyInformation: '1 year',
    shippingInformation: 'Free shipping',
    availabilityStatus: 'In Stock',
    reviews: [],
    returnPolicy: '30 days',
    minimumOrderQuantity: 1,
    meta: { createdAt: '', updatedAt: '', barcode: '', qrCode: '' },
    thumbnail: `img${id}.jpg`,
    images: [`img${id}.jpg`]
  });

  const mockProdList: Product[] = [
    createMockProduct(1, 'Product 1', 10),
    createMockProduct(2, 'Product 2', 20),
    createMockProduct(3, 'Product 3', 30)
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecList]
    }).compileComponents();

    fixture = TestBed.createComponent(RecList);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default prodList', () => {
    expect(component.prodList()).toEqual([]);
  });

  it('should accept prodList input', () => {
    componentRef.setInput('prodList', mockProdList);
    fixture.detectChanges();
    
    expect(component.prodList()).toEqual(mockProdList);
    expect(component.prodList().length).toBe(3);
  });

  it('should emit prodClick event', () => {
    const emitSpy = vi.spyOn(component.prodClick, 'emit');
    const product = mockProdList[0];
    
    component.onProdClick(product);
    expect(emitSpy).toHaveBeenCalledWith(expect.objectContaining({
      id: product.id,
      title: product.title,
      price: product.price
    }));
  });

  it('should render rec-container', () => {
    fixture.detectChanges();
    const container = fixture.debugElement.query(By.css('.rec-container'));
    expect(container).toBeTruthy();
  });

  it('should render prod items', () => {
    componentRef.setInput('prodList', mockProdList);
    fixture.detectChanges();
    
    const items = fixture.debugElement.queryAll(By.css('.prod-item'));
    expect(items.length).toBe(3);
  });

  it('should display product information', () => {
    componentRef.setInput('prodList', mockProdList);
    fixture.detectChanges();
    
    const firstItem = fixture.debugElement.query(By.css('.prod-item'));
    expect(firstItem).toBeTruthy();
    
    const img = firstItem.query(By.css('img'));
    expect(img).toBeTruthy();
  });
});
