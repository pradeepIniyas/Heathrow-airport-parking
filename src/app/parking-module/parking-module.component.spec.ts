import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParkingModuleComponent } from './parking-module.component';

describe('ParkingModuleComponent', () => {
  let component: ParkingModuleComponent;
  let fixture: ComponentFixture<ParkingModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParkingModuleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParkingModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
