import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SectionletterComponent } from './sectionletter.component';

describe('SectionletterComponent', () => {
  let component: SectionletterComponent;
  let fixture: ComponentFixture<SectionletterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SectionletterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SectionletterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
