import { ComponentFixture, TestBed } from '@angular/core/testing';
import { topNav } from './top-nav';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

describe('topNav', () => {
  let component: topNav;
  let fixture: ComponentFixture<topNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [topNav],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(topNav);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render navigation', () => {
    fixture.detectChanges();
    const nav = fixture.debugElement.query(By.css('nav'));
    expect(nav).toBeTruthy();
  });

  it('should have navList with items', () => {
    expect(component.navList()).toBeDefined();
    expect(component.navList().length).toBeGreaterThan(0);
  });

  it('should render nav links', () => {
    fixture.detectChanges();
    const links = fixture.debugElement.queryAll(By.css('.top-nav-link'));
    expect(links.length).toBeGreaterThan(0);
  });

  it('should have homeNav interface structure', () => {
    const firstNav = component.navList()[0];
    expect(firstNav).toHaveProperty('isHot');
    expect(firstNav).toHaveProperty('name');
    expect(firstNav).toHaveProperty('path');
    expect(firstNav).toHaveProperty('query');
  });

  it('should show hot icon for hot items', () => {
    fixture.detectChanges();
    const hotIcons = fixture.debugElement.queryAll(By.css('.hot-icon'));
    const hotItems = component.navList().filter(item => item.isHot);
    expect(hotIcons.length).toBe(hotItems.length);
  });
});
