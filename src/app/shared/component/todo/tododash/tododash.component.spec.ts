import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TododashComponent } from './tododash.component';

describe('TododashComponent', () => {
  let component: TododashComponent;
  let fixture: ComponentFixture<TododashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TododashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TododashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
