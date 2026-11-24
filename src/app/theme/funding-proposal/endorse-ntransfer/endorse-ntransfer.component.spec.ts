import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { EndorseNTransferComponent } from './endorse-ntransfer.component';

describe('EndorseNTransferComponent', () => {
  let component: EndorseNTransferComponent;
  let fixture: ComponentFixture<EndorseNTransferComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EndorseNTransferComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EndorseNTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
