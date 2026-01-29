import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecipeService } from 'src/app/services/recipe';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  imports: [NgForOf, NgIf, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit, OnDestroy {
  cartItems: any[] = [];
  total: number = 0;
  private routerSubscription!: Subscription;

  constructor(private recipeService: RecipeService, private router: Router) {}

  ngOnInit(): void {
    this.loadCart();
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.loadCart();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  loadCart(): void {
    this.recipeService.getCartItems().subscribe({
      next: (data: any) => {
        this.cartItems = data;
        this.calculateTotal();
      },
      error: (err: any) => {
        console.error('Error loading cart:', err);
      }
    });
  }

  calculateTotal(): void {
    this.total = this.cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  }

  removeItem(id: number): void {
    this.recipeService.removeCartItem(id).subscribe({
      next: () => {
        this.loadCart();
      },
      error: (err: any) => {
        console.error('Error removing item:', err);
      }
    });
  }



  clearCart(): void {
    this.recipeService.clearCart().subscribe({
      next: () => {
        this.cartItems = [];
        this.total = 0;
      },
      error: (err: any) => {
        console.error('Error clearing cart:', err);
      }
    });
  }

  decreaseQuantity(item: any): void {
    if (item.quantity > 1) {
      item.quantity--;
      item.totalPrice = item.price * item.quantity;
      this.updateCart();
    }
  }

  increaseQuantity(item: any): void {
    item.quantity++;
    item.totalPrice = item.price * item.quantity;
    this.updateCart();
  }

  private updateCart(): void {
    this.recipeService.updateCart(this.cartItems).subscribe({
      next: () => {
        this.calculateTotal();
      },
      error: (err: any) => {
        console.error('Error updating cart:', err);
      }
    });
  }
}
