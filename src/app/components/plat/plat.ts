import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { NgForOf } from '@angular/common';
import { RecipeService } from 'src/app/services/recipe';

@Component({
  selector: 'app-plat',
  imports: [RouterLink, NgForOf, RouterOutlet],
  templateUrl: './plat.html',
  styleUrl: './plat.css',
})
export class Plat implements OnInit {
    recipes : any[] = [] 

    constructor (private recipeService : RecipeService){}
    ngOnInit(){
      this.recipeService.getRecipes().subscribe(data=>{
        this.recipes = data
      } )
    }
}
