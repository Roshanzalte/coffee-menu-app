import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { coffee } from '../models/coffee';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class CoffeeService {

  constructor(private http :HttpClient) { }

  apiUrl = "https://api.sampleapis.com/coffee/hot";

  getCoffeeList():Observable<coffee[]>{
     return this.http.get<coffee[]>(this.apiUrl);
  }
}
