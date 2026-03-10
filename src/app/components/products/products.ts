import { Component,ViewChild } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule,MatPaginator } from '@angular/material/paginator';
import { MatSortModule,MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableDataSource } from '@angular/material/table';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
selector:'app-products',
standalone:true,
imports:[CommonModule,HttpClientModule,MatTableModule,MatPaginatorModule,MatSortModule,MatInputModule,MatFormFieldModule
],
templateUrl:'./products.html',
styleUrl:'./products.css'
})
export class Products{
  searchText=''

displayedColumns:string[]=['id','title','price']

dataSource=new MatTableDataSource<Product>()

totalProducts=0

pageSize=10

@ViewChild(MatPaginator) paginator!:MatPaginator
@ViewChild(MatSort) sort!:MatSort

constructor(private productService:ProductService){}

ngOnInit(){
this.loadProducts(0,this.pageSize)
}

loadProducts(skip:number,limit:number){

this.productService.getProducts(limit,skip,this.searchText)
.subscribe((res:any)=>{

this.dataSource.data = res.products
this.totalProducts = res.total

})

}



pageChanged(event:any){

const skip = event.pageIndex * event.pageSize;
const limit = event.pageSize;

this.loadProducts(skip,limit);

}


applyFilter(event:any){

this.searchText = event.target.value

this.loadProducts(0,this.pageSize)

}



ngAfterViewInit(){

this.dataSource.sort = this.sort;

this.dataSource.filterPredicate = (data,filter) => {
  return data.title.toLowerCase().includes(filter);
}

}


}
