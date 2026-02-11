import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { APIService } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

   allRecipe:any=[]
   approvedFeed:any=[]

    constructor(private api:APIService){}
      ngOnInit(){
      this.getAllRecipes()
      this.getApprovedStatusFeed()
    }
  
    getAllRecipes(){
      this.api.getRecipeApi().subscribe((res:any)=>{
        this.allRecipe=res.slice(0,6)
        console.log(this.allRecipe)
      })
    }

    getApprovedStatusFeed(){
      this.api.getApprovedStatus().subscribe((res:any)=>{
        console.log(res)
        this.approvedFeed=res
      })
    }
}
