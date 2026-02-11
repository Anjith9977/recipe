import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { APIService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

  downloadRecipe: any = []
  profilepic: string = "https://www.freepik.com/free-photos-vectors/animal"
  constructor(private api: APIService) { }

  ngOnInit() {
    this.getDownloadRecipe()
    const user = JSON.parse(sessionStorage.getItem("user") || "")
    if (user.profile != "") {
      this.profilepic = user.profile
    }
  }

  getDownloadRecipe() {
    this.api.getDownloadRecipeApi().subscribe((res: any) => {
      this.downloadRecipe = res
      console.log(this.downloadRecipe)
    })
  }

  getFile(event: any) {

    let uploadFile = event.target.files[0]
    const fr = new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload = (event: any) => {
      // console.log(event.target.result)
      this.profilepic=event.target.result
    }
  }

  updateProfile(){
    this.api.updateProfileApi({profile:this.profilepic}).subscribe((res:any)=>{
      sessionStorage.setItem("user",JSON.stringify(res))

      console.log(res);

      this.profilepic = res.profile
      alert("profile updated successfully")
      
    })
  }



}
