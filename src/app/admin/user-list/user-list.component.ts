import { Component } from '@angular/core';
import { APIService } from '../../services/api.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {

  allUsers:any=[]

  constructor(private api:APIService){}

  ngOnInit(){
    this.getUser()
  }


  getUser(){
    this.api.getUserApi().subscribe((res:any)=>{
      console.log(res)
      this.allUsers=res
     
    })
  }

}
