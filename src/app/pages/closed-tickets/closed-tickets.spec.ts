import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClosedTickets } from './closed-tickets';

describe('ClosedTickets', () => {
  let component: ClosedTickets;
  let fixture: ComponentFixture<ClosedTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClosedTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClosedTickets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
