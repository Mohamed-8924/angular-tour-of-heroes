import { HeroService } from './../hero';
import { Component, OnInit } from '@angular/core';
import { Hero } from '../interfaces/hero';

@Component({
  selector: 'app-heroes',
  standalone: false,
  styleUrl: './heroes.css',
  templateUrl: './heroes.html',
})
export class Heroes implements OnInit {
  constructor(private heroService: HeroService) {}

  heroes: Hero[] = [];

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes().subscribe((res: any) => (this.heroes = res));
  }
}
