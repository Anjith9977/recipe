import { Component } from '@angular/core';
import { APIService } from '../../services/api.service';
import { recipeModel } from '../model/recipeModel';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css'
})
export class ManageRecipeComponent {


  constructor(private api:APIService){}


  cuisineArray:any=[]
  mealArray:any=[]
  recipeDetails:recipeModel={}
  ingredientArray:string[]=[]
  instructionArray:string[]=[]
  mealSelectArray:string[]=[]


ngOnInit(){
  this.getAllRecipes()
 
  
}

    getAllRecipes() {
    this.api.getRecipeApi().subscribe((res: any) => {
      
      

      // Cuisine array
      res.forEach((item: any) => {
       (!this.cuisineArray.includes(item.cuisine)) &&
          this.cuisineArray.push(item.cuisine);
        }
      );
      console.log(this.cuisineArray)

      // Meal type array
      res.forEach((item: any) => {
        item.mealType.forEach((meal: string) => {
          (!this.mealArray.includes(meal)) &&
            this.mealArray.push(meal);
          } );
      
      });

      console.log(this.mealArray);
    });
  }



  addIngredients(inputTag:any){

    if(inputTag.value){
      this.ingredientArray.push(inputTag.value)
      inputTag.value=''
    console.log(this.ingredientArray)
    }
    

  }






    addInstructions(inputTag:any){

    if(inputTag.value){

      this.instructionArray.push(inputTag.value)
      inputTag.value=''
    console.log(this.instructionArray)
    }
    

  }







  removeInstruction(ing:string){
   
 this.instructionArray=this.instructionArray.filter((item:string)=>item!=ing)





  }


  removeIngredient(ins:string){

     this.ingredientArray=this.ingredientArray.filter((item:string)=>item!=ins)
  }



addMealType(event:any){
  if(event.target.checked){
    this.mealSelectArray.push(event.target.name)
  }
  else{
    this.mealSelectArray=this.mealSelectArray.filter((type:string)=>type!=event.target.name)
  }

}

addRecipe(){
  console.log(this.recipeDetails)
  
}




}


