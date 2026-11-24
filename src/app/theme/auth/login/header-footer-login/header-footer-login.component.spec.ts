import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HeaderFooterLoginComponent } from './header-footer-login.component';

describe('HeaderFooterLoginComponent', () => {
  let component: HeaderFooterLoginComponent;
  let fixture: ComponentFixture<HeaderFooterLoginComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HeaderFooterLoginComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderFooterLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
