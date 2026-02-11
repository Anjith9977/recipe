import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { APIService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-saved-recipes',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './saved-recipes.component.html',
  styleUrl: './saved-recipes.component.css'
})
export class SavedRecipesComponent {

   savedOnes:any=[]
constructor(private api:APIService, private routes:Router){

}
ngOnInit(){
  this.SavedRecipes()

}

SavedRecipes(){
  this.api.getSavedRecipes().subscribe({
   next:((res)=>{
      console.log(res);
      this.savedOnes=res
      console.log(this.savedOnes);
      
   }),
   error:((error)=>{
    console.log(error);
    

   })
  }
  )
}


viewRecipe(id:any){
if (sessionStorage.getItem('token')) {
  this.routes.navigateByUrl(`view/recipe/${id}`)
} else {
  alert('please login for acess teh recipes')
  this.routes.navigateByUrl('/login')
}
}

deleteRecipe(id:any){
  this.api.deleteSavedRecipesApi(id).subscribe((res:any)=>{
    alert("Recipe Deleted")
    this.SavedRecipes()
  })
}

}
