import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { testComponentComponent } from './testComponent.component';

describe('DocumentMasterComponent', () => {
  let component: testComponentComponent;
  let fixture: ComponentFixture<testComponentComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ testComponentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(testComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
