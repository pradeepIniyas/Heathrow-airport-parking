import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlobalHeaderFooterComponent } from './global-header-footer.component';

describe('GlobalHeaderFooterComponent', () => {
  let component: GlobalHeaderFooterComponent;
  let fixture: ComponentFixture<GlobalHeaderFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalHeaderFooterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GlobalHeaderFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
