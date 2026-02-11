import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  constructor(private router:Router){}

issidebarOpen:boolean=true
colWidth:String="col-lg-9"
  menubtnClick(){
    this.issidebarOpen=!this.issidebarOpen
    this.colWidth="col"
    
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')

  }

}
