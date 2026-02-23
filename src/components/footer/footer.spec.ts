import { ComponentFixture, TestBed } from '@angular/core/testing';
import { commonFooter } from './footer';
import { By } from '@angular/platform-browser';

describe('commonFooter', () => {
  let component: commonFooter;
  let fixture: ComponentFixture<commonFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [commonFooter]
    }).compileComponents();

    fixture = TestBed.createComponent(commonFooter);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render footer element', () => {
    fixture.detectChanges();
    const footerElement = fixture.debugElement.query(By.css('footer'));
    expect(footerElement).toBeTruthy();
  });

  it('should contain footer sections', () => {
    fixture.detectChanges();
    const footerContent = fixture.debugElement.query(By.css('.footer-content'));
    expect(footerContent).toBeTruthy();
  });

  it('should have footer links', () => {
    fixture.detectChanges();
    const links = fixture.debugElement.queryAll(By.css('a'));
    expect(links.length).toBeGreaterThan(0);
  });
});
