import { Component, OnInit } from '@angular/core';
import { Hero } from '../hero';
import { HEROS } from '../mock-heros';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// import { log } from 'console';
import { HeroDetailComponent } from '../hero-detail/hero-detail.component';
import { HEROService } from '../hero.service';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [CommonModule, FormsModule, HeroDetailComponent],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.scss'
})
export class HeroesComponent implements OnInit {

  // value = 1.23


  heros = HEROS;                             //Create a component property heros and fill it with the hero list imported from mock-heroes.t
  // selectedHero = { name: '', id: 1 };


  heroes: Hero[] = [];

  selectedHero?: Hero;

  // hero: Hero = {
  //   id: 1,
  //   name: 'Big Boy'
  // }

  constructor(private heroService: HEROService) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    // this.heroes = this.heroService.getHeroes();
    // console.log(this.heroes);
    this.heroService.getHeroes()
      .subscribe(x => {                     //when  response data (heroes) is received, run this function.
        console.log(x);
        this.heroes = x;
      })

  }

  onSelect(hero: Hero): void {
    this.selectedHero = hero;

  }

}
