import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule,FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Iproduct[];
  categories: Icategory[];
  selectedCategoryId:number = 0
  totalOrderPrice: number = 0;

  constructor() {
    this.products = [
      {
        id: 1,
        name: 'Dell laptop',
        price: 120000,
        quantity: 3,
        catId: 1,
        imgUrl: 'https://fakeimg.deblan.org/300',
      },
      {
        id: 2,
        name: 'Iphone laptop',
        price: 43000,
        quantity: 3,
        catId: 2,
        imgUrl: 'https://fakeimg.deblan.org/300',
      },
      {
        id: 3,
        name: 'Hp laptop',
        price: 40000,
        quantity: 4,
        catId: 3,
        imgUrl: 'https://fakeimg.deblan.org/300',
      },
      {
        id: 4,
        name: 'Tornado laptop',
        price: 4500,
        quantity: 2,
        catId: 4,
        imgUrl: 'https://fakeimg.deblan.org/300',
      },
    ];
    this.categories = [
      { id: 1, name: 'Laptop' },
      {
        id: 2,
        name: 'Mobile',
      },
      { id: 3, name: 'Tablet' },
    ];
  }

  buy(count: string, price: number) {
    this.totalOrderPrice = +count * price;
  }
  change(){
    this.selectedCategoryId = 3
  }
}
