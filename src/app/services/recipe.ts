import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private apiUrl = 'http://localhost:3000/recipes'
  private cartUrl = 'http://localhost:3000/cart'
  constructor (private http:HttpClient){}

  getRecipes ():Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl)
  }

  getRecipeById (id:any) : any {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getCartItems(): Observable<any[]> {
    return this.http.get<any[]>(this.cartUrl);
  }

  addToCart(cartItem: any): Observable<any> {
    return this.http.post<any>(this.cartUrl, cartItem);
  }

  removeCartItem(id: number): Observable<any> {
    return this.http.delete<any>(`${this.cartUrl}/${id}`);
  }

  clearCart(): Observable<any> {
    return this.http.delete<any>(this.cartUrl);
  }

  updateCart(cartItems: any[]): Observable<any> {
    return this.http.put<any>(this.cartUrl, cartItems);
  }

}
