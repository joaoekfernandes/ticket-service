import { Routes } from '@angular/router';
import { NewTicket } from './pages/new-ticket/new-ticket';
import { ClosedTickets } from './pages/closed-tickets/closed-tickets';
import { OpenedTickets } from './pages/opened-tickets/opened-tickets';
import { Pages } from './pages/pages';

export const routes: Routes = [
  {
    path: '',
    component: Pages,
    children: [
      {path: 'new-ticket', component: NewTicket },
      {path: 'closed-tickets', component: ClosedTickets},
      {path: 'opened-tickets', component: OpenedTickets}
    ]
  },
  { path: '**', redirectTo: '' }
];
