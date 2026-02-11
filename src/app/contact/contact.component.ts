import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"
import { APIService } from '../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HeaderComponent, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  testimonyForm: FormGroup

  constructor(private fb: FormBuilder, private api: APIService) {
    this.testimonyForm = this.fb.group({
      username: ['', [Validators.required, Validators.pattern('[a-zA-Z ]*$')]],
      email: ['', [Validators.required, Validators.email]],
      description: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9 ]*$')]]
    });
  }

  addfeedback() {

    if (this.testimonyForm.valid) {
      const username = this.testimonyForm.value.username
      const email = this.testimonyForm.value.email
      const description = this.testimonyForm.value.description

      this.api.addTestimonyAPI({ username, email, description }).subscribe((res: any) => {
        alert("Thankyou for your feedback")
        this.testimonyForm.reset()

      })
    }
    else {
      alert("enter field completely")
    }
  }
}