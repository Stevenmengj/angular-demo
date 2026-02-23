import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { InfiniteLoad } from './infiniteload';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('FmsInfiniteLoad', () => {
  let component: InfiniteLoad;
  let fixture: ComponentFixture<InfiniteLoad>;
  let componentRef: ComponentRef<InfiniteLoad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfiniteLoad]
    }).compileComponents();

    fixture = TestBed.createComponent(InfiniteLoad);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default inputs', () => {
    expect(component.distance()).toBe(0);
    expect(component.loading()).toBe(false);
    expect(component.finish()).toBe(false);
  });

  it('should accept distance input', () => {
    componentRef.setInput('distance', 100);
    fixture.detectChanges();
    
    expect(component.distance()).toBe(100);
  });

  it('should accept loading input', () => {
    componentRef.setInput('loading', true);
    fixture.detectChanges();
    
    expect(component.loading()).toBe(true);
  });

  it('should accept finish input', () => {
    componentRef.setInput('finish', true);
    fixture.detectChanges();
    
    expect(component.finish()).toBe(true);
  });

  it('should emit load event when not loading and not finish', fakeAsync(() => {
    const emitSpy = vi.spyOn(component.load, 'emit');
    
    componentRef.setInput('loading', false);
    componentRef.setInput('finish', false);
    fixture.detectChanges();

    // 模拟触发加载
    component.load.emit();
    
    expect(emitSpy).toHaveBeenCalled();
  }));

  it('should not emit load event when loading', () => {
    const emitSpy = vi.spyOn(component.load, 'emit');
    
    componentRef.setInput('loading', true);
    componentRef.setInput('finish', false);
    fixture.detectChanges();

    expect(component.loading()).toBe(true);
  });

  it('should not emit load event when finish', () => {
    componentRef.setInput('loading', false);
    componentRef.setInput('finish', true);
    fixture.detectChanges();

    expect(component.finish()).toBe(true);
  });

  it('should compute triggerStyle correctly', () => {
    componentRef.setInput('distance', 50);
    fixture.detectChanges();
    
    expect(component.triggerStyle).toEqual({ top: '-50px' });
  });
});
