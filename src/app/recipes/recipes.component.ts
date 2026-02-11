import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { APIService } from '../services/api.service';
import { Router } from '@angular/router';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule, NgModel } from '@angular/forms';
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [HeaderComponent,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {
  allRecipe: any = []
  cuisineArray: any = []
  mealArray: any = []
  dummyArry: any = []
  searchKey:string = ""
  p:number=1

  constructor(private api: APIService, private router: Router) { }
  ngOnInit() {
    this.getAllRecipes()
  }

  getAllRecipes() {
    this.api.getRecipeApi().subscribe((res: any) => {
      this.allRecipe = res
      this.dummyArry = res
      // console.log(this.allRecipe)
      this.allRecipe.forEach((items: any) => {
        !this.cuisineArray.includes(items.cuisine) && this.cuisineArray.push(items.cuisine)
        items.mealType.forEach((items: any) => {
          !this.mealArray.includes(items) && this.mealArray.push(items)
        })
      });
      // console.log(this.cuisineArray)


      console.log(this.mealArray)


    })
  }

  filteringTypes(key: string, value: any) {
    console.log(key, value);

    this.allRecipe = this.dummyArry.filter((res: any) =>
      res[key].includes(value)
      // console.log(this.allRecipes);
    )
    console.log(this.allRecipe)
  }

  viewRecipe(id: string) {
    if (sessionStorage.getItem("token")) {

      this.router.navigateByUrl(`view/recipe/${id}`)

    }
    else {
      alert("Please login to get full access to our Recipe Details")
    }
  }


}
