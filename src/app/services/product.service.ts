import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})
export class ProductService{

constructor(private http:HttpClient){}

getProducts(limit:number,skip:number,search:string=''){

if(search){
return this.http.get(
`https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`
);
}

return this.http.get(
`https://dummyjson.com/products?limit=${limit}&skip=${skip}&select=title,price`
);

}


}
