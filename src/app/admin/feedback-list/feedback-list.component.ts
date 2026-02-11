import { Component } from '@angular/core';
import { APIService } from '../../services/api.service';

@Component({
  selector: 'app-feedback-list',
  templateUrl: './feedback-list.component.html',
  styleUrl: './feedback-list.component.css'
})
export class FeedbackListComponent {

  feedbackList:any=[]

  constructor(private api:APIService){}

  ngOnInit(){
    this.displayAllFeedbacks()
  }

  displayAllFeedbacks(){
    this.api.getAllFeedBackApi().subscribe((res:any)=>{
      console.log(res);
      
      this.feedbackList=res
  


    })
  }

  updateFeedback(id:string,status:string){
    this.api.updateStatusApi(id,status).subscribe((res:any)=>{
         this.displayAllFeedbacks()
    })
  }


}
