import { Component, OnInit } from '@angular/core';
import { HeroService } from '../hero';
import { Hero } from '../interfaces/hero';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  constructor(private heroService: HeroService) {}

  ngOnInit(): void {
    this.heroService.getHeroes().subscribe((res) => (this.fivHero = res.slice(1, 5)));
  }
  fivHero: Hero[] = [];
}
