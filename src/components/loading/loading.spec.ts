import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageLoading } from './loading';
import { ComponentRef } from '@angular/core';

describe('PageLoading', () => {
  let component: PageLoading;
  let fixture: ComponentFixture<PageLoading>;
  let componentRef: ComponentRef<PageLoading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageLoading]
    }).compileComponents();

    fixture = TestBed.createComponent(PageLoading);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.fill()).toBe('#000');
    expect(component.showBg()).toBe(false);
    expect(component.size()).toBe('');
  });

  it('should accept fill color', () => {
    componentRef.setInput('fill', '#ff0000');
    fixture.detectChanges();
    
    expect(component.fill()).toBe('#ff0000');
  });

  it('should accept showBg', () => {
    componentRef.setInput('showBg', true);
    fixture.detectChanges();
    
    expect(component.showBg()).toBe(true);
  });

  it('should accept size', () => {
    const sizes = ['large', 'small', 'mini'] as const;
    
    sizes.forEach(size => {
      componentRef.setInput('size', size);
      fixture.detectChanges();
      
      expect(component.size()).toBe(size);
    });
  });
});
