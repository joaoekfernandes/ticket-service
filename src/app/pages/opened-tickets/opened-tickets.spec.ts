import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenedTickets } from './opened-tickets';

describe('OpenedTickets', () => {
  let component: OpenedTickets;
  let fixture: ComponentFixture<OpenedTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenedTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenedTickets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
