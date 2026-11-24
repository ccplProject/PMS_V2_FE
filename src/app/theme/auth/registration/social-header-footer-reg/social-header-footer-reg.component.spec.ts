import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SocialHeaderFooterRegComponent } from './social-header-footer-reg.component';

describe('SocialHeaderFooterRegComponent', () => {
  let component: SocialHeaderFooterRegComponent;
  let fixture: ComponentFixture<SocialHeaderFooterRegComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SocialHeaderFooterRegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SocialHeaderFooterRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
