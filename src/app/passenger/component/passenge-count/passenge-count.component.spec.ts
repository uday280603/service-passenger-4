import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassengeCountComponent } from './passenge-count.component';

describe('PassengeCountComponent', () => {
  let component: PassengeCountComponent;
  let fixture: ComponentFixture<PassengeCountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassengeCountComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassengeCountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
