import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoreBookingInfoComponent } from './more-booking-info.component';

describe('MoreBookingInfoComponent', () => {
  let component: MoreBookingInfoComponent;
  let fixture: ComponentFixture<MoreBookingInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreBookingInfoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoreBookingInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
