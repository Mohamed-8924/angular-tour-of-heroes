import { Component, OnInit } from '@angular/core';
import { Hero } from '../interfaces/hero';
import { ActivatedRoute } from '@angular/router';
import { HeroService } from '../hero';
import { Location } from '@angular/common';

@Component({
  selector: 'app-hero-detail',
  standalone: false,
  styleUrl: './hero-detail.css',
  templateUrl: './hero-detail.html',
})
export class HeroDetail implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location,
  ) {}

  hero: Hero | undefined;

  ngOnInit(): void {
    this.getHero();
  }

  getHero() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHero(id).subscribe((hero) => (this.hero = hero));
  }

  goBack(): void {
    this.location.back();
  }
}
