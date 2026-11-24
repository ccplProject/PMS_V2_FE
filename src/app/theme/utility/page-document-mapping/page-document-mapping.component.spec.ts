import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PageDocumentMappingComponent } from './page-document-mapping.component';

describe('PageDocumentMappingComponent', () => {
  let component: PageDocumentMappingComponent;
  let fixture: ComponentFixture<PageDocumentMappingComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PageDocumentMappingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PageDocumentMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
