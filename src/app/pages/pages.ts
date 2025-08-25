import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pages',
  imports: [Navbar, RouterOutlet, CommonModule],
  templateUrl: './pages.html',
  styleUrl: './pages.css'
})
export class Pages {
  showMenu = true;

  constructor(private router: Router){
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.showMenu = event.url === '/' || event.url === '';
    });
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

}
