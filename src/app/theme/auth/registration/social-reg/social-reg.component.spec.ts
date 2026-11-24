import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SocialRegComponent } from './social-reg.component';

describe('SocialRegComponent', () => {
  let component: SocialRegComponent;
  let fixture: ComponentFixture<SocialRegComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SocialRegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SocialRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
