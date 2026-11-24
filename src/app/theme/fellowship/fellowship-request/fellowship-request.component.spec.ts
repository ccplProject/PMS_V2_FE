import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FellowshipRequestComponent } from './fellowship-request.component';

describe('FellowshipRequestComponent', () => {
  let component: FellowshipRequestComponent;
  let fixture: ComponentFixture<FellowshipRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FellowshipRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FellowshipRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
