import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { APIService } from '../services/api.service';
import { NgFor } from '@angular/common';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'


@Component({
  selector: 'app-view-recipes',
  standalone: true,
  imports: [HeaderComponent, NgFor],
  templateUrl: './view-recipes.component.html',
  styleUrl: './view-recipes.component.css'
})
export class ViewRecipesComponent {

  recipeId: string = ""
  recipeDetails: any = {}
  relatedRecipe: any = []

  constructor(private ar: ActivatedRoute, private api: APIService, private route: Router) { }

  ngOnInit() {
    this.ar.params.subscribe((res: any) => {
      console.log(res)
      this.recipeId = res.id
      this.viewRecipe()
    })
  }

  viewRecipe() {
    this.api.viewRecipeApi(this.recipeId).subscribe((res: any) => {
      console.log(res)
      this.recipeDetails = res
      console.log(this.recipeDetails);
      this.getRelatedRecipe(this.recipeDetails.cuisine)

    })
  }

  getRelatedRecipe(cuisine: string) {
    this.api.getRelatedRecipesApi(cuisine).subscribe((res: any) => {
      console.log(res)
      if (res.length > 1) {
        this.relatedRecipe = res.filter((item: any) => item._id != this.recipeId)
      }

    })
  }

  savedRecipe() {
    this.api.savedRecipeApi(this.recipeId, this.recipeDetails).subscribe({
      next: (res: any) => {
        alert("Recipe Added to yor collection")
        // this.route.navigateByUrl('/savedRecipes')
      },
      error: (reason: any) => {
        console.log(reason)
      }
    })
  }

  generatePDF() {
    const pdf = new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipeDetails.name, 10, 10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cusine:${this.recipeDetails.cuisine}`, 10, 20)
    pdf.text(`Servings:${this.recipeDetails.Servings}`, 10, 25)
    pdf.text(`Mode of Cooking:${this.recipeDetails.difficulty}`, 10, 30)
    pdf.text(`Total Preperation Time:${this.recipeDetails.prepTimeMinutes}`, 10, 35)
    pdf.text(`Total Calorie Per Serving:${this.recipeDetails.caloriesPerServing}`, 10, 40)
    pdf.text(`Total Calorie Per Serving:${this.recipeDetails.caloriesPerServing}`, 10, 45)
    let head = [['Ingredients Needed', 'Cooking Instructions']]
    let body = []
    body.push([this.recipeDetails.ingredients, this.recipeDetails.instructions])
    autoTable(pdf, { head, body, startY: 50 })
    pdf.output('dataurlnewwindow')
    pdf.save("download-recipe.pdf")

  }

  downloadRecipe() {

    this.api.downloadRecipesApi(this.recipeId, this.recipeDetails).subscribe((res: any) => {
      console.log(res)
      this.generatePDF()
    })
  }


}


