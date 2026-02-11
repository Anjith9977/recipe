import { Component } from '@angular/core';
import { APIService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {

  recipeList: any = []
  searchkey: string = ""

  constructor(private api: APIService) { }

  ngOnInit() {
    this.api.getRecipeApi().subscribe((res: any) => {
      console.log(res)
      this.recipeList = res
    })
  }

}
