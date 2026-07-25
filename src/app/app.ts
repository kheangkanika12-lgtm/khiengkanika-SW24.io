import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Product } from './product/product';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,RouterLink,RouterLinkActive],   
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = "WELCOME TO ANGULAR ";
  // // Declear variable using TypeScript
  // studentid: Number=7;
  // studentname: String="Khieng Kanika";
  // subject: String="Web Development III" ;
  // dateOfBrith: Date = new Date("2026/04/16");
  // productId : number = 1;
  // productName : string = "Laptop";
  // Quantity : number =  2;
  // Price : number = 800.00;
  // Amount : number = this.Quantity*this.Price;
  // description: string = "High performance laptop";
  // createdDate : Date = new Date("2026/04/02");
  // otherDate : Date = new Date ("2026/04/16");
}
