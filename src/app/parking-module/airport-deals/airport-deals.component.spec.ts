import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AirportDealsComponent } from './airport-deals.component';

describe('AirportDealsComponent', () => {
  let component: AirportDealsComponent;
  let fixture: ComponentFixture<AirportDealsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AirportDealsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AirportDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
