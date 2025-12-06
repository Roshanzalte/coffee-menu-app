import { Component } from '@angular/core';
import { CoffeeService } from '../../services/coffee.service';
import { coffee } from '../../models/coffee';

@Component({
  selector: 'app-coffee-list',
  templateUrl: './coffee-list.component.html',
  styleUrl: './coffee-list.component.css'
})
export class CoffeeListComponent {
 constructor(private coffeeservice :CoffeeService){}
  coffeeItems: coffee[]=[]


loading = false;
error ='';

ngOnInit(){
  this.fetchCoffeeList();
}
  fetchCoffeeList() {
    this.loading = true;
    this.error = '';

    this.coffeeservice.getCoffeeList().subscribe({
      next: (res: coffee[]) => {
        this.coffeeItems = res;
        this.loading = false;
        console.log(res);
      },
      error: (err:any) => {
        console.error(err);
        this.error = 'Failed to load coffee items. Please try again.';
        this.loading = false;
      }
    });
  }
}
