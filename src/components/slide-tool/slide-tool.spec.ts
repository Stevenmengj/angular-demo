import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SlideTool } from './slide-tool';
import { By } from '@angular/platform-browser';
import { ComponentRef } from '@angular/core';
import { provideRouter } from '@angular/router';

describe('SlideTool', () => {
  let component: SlideTool;
  let fixture: ComponentFixture<SlideTool>;
  let componentRef: ComponentRef<SlideTool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideTool],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SlideTool);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render slide-tool container', () => {
    fixture.detectChanges();
    const container = fixture.debugElement.query(By.css('.slide-tool'));
    expect(container).toBeTruthy();
  });

  it('should have tool boxes', () => {
    fixture.detectChanges();
    const toolBoxes = fixture.debugElement.queryAll(By.css('.tool-box'));
    expect(toolBoxes.length).toBeGreaterThan(0);
  });

  it('should have cart link', () => {
    fixture.detectChanges();
    const cartLink = fixture.debugElement.query(By.css('[routerLink="/cart"]'));
    expect(cartLink).toBeTruthy();
  });

  it('should have search link', () => {
    fixture.detectChanges();
    const searchLink = fixture.debugElement.query(By.css('[routerLink="/search"]'));
    expect(searchLink).toBeTruthy();
  });

  it('should inject ActivatedRoute', () => {
    expect(component.route).toBeTruthy();
  });

  it('should compute routePage from route snapshot', () => {
    // routePage 是基于当前路由计算的信号
    expect(component.routePage()).toBeDefined();
  });
});
