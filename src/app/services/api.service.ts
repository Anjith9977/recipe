import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class APIService {

  server_url = "http://localhost:3000"

  constructor(private http: HttpClient) { }

  addTestimonyAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/adduser`, reqBody)
  }

  getRecipeApi() {
    return this.http.get(`${this.server_url}/getRecipe`)
  }

  registerUserApi(reqBody: any) {
    return this.http.post(`${this.server_url}/registerUser`, reqBody)
  }

  loginUserApi(reqBody: any) {
    return this.http.post(`${this.server_url}/loginUser`, reqBody)
  }


  appendToken() {
    let headers = new HttpHeaders()
    const token = sessionStorage.getItem("token")
    headers = headers.append("Authorization", `Bearer ${token}`)
    return { headers }
  }

  viewRecipeApi(id: string) {
    return this.http.get(`${this.server_url}/view-recipe/${id}`, this.appendToken())
  }

  getRelatedRecipesApi(cuisine: string) {
    return this.http.get(`${this.server_url}/related-recipes?cuisine=${cuisine}`, this.appendToken())
  }

  savedRecipeApi(id: string, body: {}) {
    return this.http.post(`${this.server_url}/saved-recipes/${id}`, body, this.appendToken())
  }

  getSavedRecipes() {
    return this.http.get(`${this.server_url}/getSvedRecipe`, this.appendToken())
  }

  deleteSavedRecipesApi(id:string) {
    return this.http.delete(`${this.server_url}/delete-savedRecipe/${id}`, this.appendToken())
  }

  downloadRecipesApi(id:string,body:{}){
    return this.http.post(`${this.server_url}/downloadRecipe/${id}`,body,this.appendToken())
  }

  getDownloadRecipeApi(){
    return this.http.get(`${this.server_url}/get-download-recipes`,this.appendToken())
  }

  updateProfileApi(body:any){
    return this.http.put(`${this.server_url}/edit-user`,body,this.appendToken())
  }

  getUserApi(){
    return this.http.get(`${this.server_url}/get-all-user`,this.appendToken())
  }

  getAllDownloadRecipeApi(){
    return this.http.get(`${this.server_url}/get-all-download`,this.appendToken())
  }

  getAllFeedBackApi(){
    return this.http.get(`${this.server_url}/get-all-testimony`,this.appendToken())
  }

  updateStatusApi(id:string,status:string){
    return this.http.get(`${this.server_url}/update-status/${id}?status=${status}`,this.appendToken())
  }

  getApprovedStatus(){
    return this.http.get(`${this.server_url}/get-Approved-Status`)
  }
} 
