import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { RecipeService } from 'src/app/services/recipe';
import { NgIf, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-plat-page',
  imports: [NgIf, NgForOf, FormsModule],
  templateUrl: './plat-page.html',
  styleUrl: './plat-page.css',
})
export class PlatPage implements OnInit, OnDestroy {
  recipe : any ;
  quantity: number = 1;
  private subscription!: Subscription;
  private routerSubscription!: Subscription;

  constructor(private route: ActivatedRoute, private router: Router, private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.subscription = this.route.paramMap.subscribe(params => {
      const recipeId = Number(params.get('id'));
      this.recipeService.getRecipeById(recipeId).subscribe({
        next: (data : any) => {
          this.recipe = data;
        },
        error: (err: any) => {
          console.error('Error fetching recipe:', err);
        }
      });
    });

    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Reload if needed, but paramMap should handle it
      });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  addToCart(): void {
    const cartItem = {
      ...this.recipe,
      quantity: this.quantity,
      totalPrice: this.recipe.price * this.quantity
    };

    this.recipeService.addToCart(cartItem).subscribe({
      next: () => {
        alert('Added to cart!');
      },
      error: (err: any) => {
        console.error('Error adding to cart:', err);
        alert('Failed to add to cart.');
      }
    });
  }
}
