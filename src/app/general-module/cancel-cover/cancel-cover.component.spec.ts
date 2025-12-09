import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelCoverComponent } from './cancel-cover.component';

describe('CancelCoverComponent', () => {
  let component: CancelCoverComponent;
  let fixture: ComponentFixture<CancelCoverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelCoverComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CancelCoverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
