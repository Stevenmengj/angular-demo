import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonBanner } from './banner';
import { By } from '@angular/platform-browser';
import { ComponentRef } from '@angular/core';

describe('CommonBanner', () => {
  let component: CommonBanner;
  let fixture: ComponentFixture<CommonBanner>;
  let componentRef: ComponentRef<CommonBanner>;

  const mockSlides = [
    { id: '1', image: 'https://example.com/1.jpg', alt: 'Slide 1' },
    { id: '2', image: 'https://example.com/2.jpg', alt: 'Slide 2' },
    { id: '3', image: 'https://example.com/3.jpg', alt: 'Slide 3' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonBanner]
    }).compileComponents();

    fixture = TestBed.createComponent(CommonBanner);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.loop()).toBe(true);
    expect(component.autoplay()).toBe(true);
    expect(component.autoplayDelay()).toBe(3000);
    expect(component.pagination()).toBe(true);
    expect(component.speed()).toBe(300);
    expect(component.nav()).toBe(false);
  });

  it('should compute customOptions correctly', () => {
    const options = component.customOptions();
    
    expect(options.loop).toBe(true);
    expect(options.autoplay).toBe(true);
    expect(options.autoplayTimeout).toBe(3000);
    expect(options.dots).toBe(true);
    expect(options.nav).toBe(false);
    expect(options.navSpeed).toBe(300);
  });

  it('should update customOptions when inputs change', () => {
    componentRef.setInput('loop', false);
    componentRef.setInput('autoplay', false);
    componentRef.setInput('pagination', false);
    fixture.detectChanges();

    const options = component.customOptions();
    expect(options.loop).toBe(false);
    expect(options.autoplay).toBe(false);
    expect(options.dots).toBe(false);
  });

  it('should emit slideChange event', () => {
    const emitSpy = vi.spyOn(component.slideChange, 'emit');
    
    component.onSlideChanged({ slideIndex: 2 });
    expect(emitSpy).toHaveBeenCalledWith(2);

    component.onSlideChanged({ startPosition: 1 });
    expect(emitSpy).toHaveBeenCalledWith(1);
  });

  it('should emit slideClick event', () => {
    const emitSpy = vi.spyOn(component.slideClick, 'emit');
    const slide = mockSlides[0];
    
    component.onSlideClick(slide);
    expect(emitSpy).toHaveBeenCalledWith(slide);
  });

  it('should handle empty slides', () => {
    componentRef.setInput('slides', []);
    fixture.detectChanges();
    
    expect(component.slides()).toEqual([]);
  });

  it('should handle slides input', () => {
    componentRef.setInput('slides', mockSlides);
    fixture.detectChanges();
    
    expect(component.slides()).toEqual(mockSlides);
    expect(component.slides().length).toBe(3);
  });
});
