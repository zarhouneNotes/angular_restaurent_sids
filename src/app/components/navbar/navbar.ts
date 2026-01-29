import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { RecipeService } from 'src/app/services/recipe';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, NgIf],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnDestroy {
  cartItemCount: number = 0;
  private intervalId: any;

  constructor(private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.updateCartItemCount();
    this.intervalId = setInterval(() => this.updateCartItemCount(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  updateCartItemCount(): void {
    this.recipeService.getCartItems().subscribe({
      next: (data: any) => {
        this.cartItemCount = data.reduce((total: number, item: any) => total + item.quantity, 0);
      },
      error: (err: any) => {
        console.error('Error updating cart count:', err);
      }
    });
  }

  getCartItemCount(): number {
    return this.cartItemCount;
  }
}
