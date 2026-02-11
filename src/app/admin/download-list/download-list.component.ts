import { Component } from '@angular/core';
import { APIService } from '../../services/api.service';

@Component({
  selector: 'app-download-list',
  templateUrl: './download-list.component.html',
  styleUrl: './download-list.component.css'
})
export class DownloadListComponent {

  allDownloads:any=[]

  constructor(private api:APIService){}

  ngOnInit(){
    this.getAllDownload()
  }

  getAllDownload(){
    this.api.getAllDownloadRecipeApi().subscribe((res:any)=>{
      console.log(res)
      this.allDownloads=res
    })
  }

}
