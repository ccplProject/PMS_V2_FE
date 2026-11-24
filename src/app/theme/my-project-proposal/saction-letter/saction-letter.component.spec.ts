import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SactionLetterComponent } from './saction-letter.component';

describe('SactionLetterComponent', () => {
  let component: SactionLetterComponent;
  let fixture: ComponentFixture<SactionLetterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SactionLetterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SactionLetterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
