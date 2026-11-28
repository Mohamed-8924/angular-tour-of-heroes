import { MessageService } from './message';
import { Service, inject } from '@angular/core';
import { Hero } from './interfaces/hero';
import { HEROES } from './list-heroes';
import { Observable, of } from 'rxjs';

@Service()
export class HeroService {
  private messageService = inject(MessageService);
  getHeroes(): Observable<Hero[]> {
    this.messageService.add('HeroService: OK');
    return of(HEROES);
  }

  getHero(id: number): Observable<Hero> {
    const hero = HEROES.find((hero) => hero.id === id)!;
    this.messageService.add(`HeroService: hero is id is= ${id}`);
    return of(hero);
  }
}
