import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { APIService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm: FormGroup

  constructor(private fb: FormBuilder, private api: APIService, private router: Router) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z ]*')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required, Validators.pattern('[a-zA-Z0-9 ]*')]
    })
  }

  register() {

    const name = this.registerForm.value.name
    const email = this.registerForm.value.email
    const password = this.registerForm.value.password

    this.api.registerUserApi({ name, email, password }).subscribe({
      next: ((res: any) => {
        console.log(res)

          alert(`Welcome ${res.name}...please login to explore our site`)
          this.router.navigateByUrl('/login')
        

      }),
      error: ((reason: any) => {
        console.log(reason)

         if(reason.status == 409){
          alert(`user already registered please login to explore our site`)
          this.router.navigateByUrl('/login')
        }
      })
    })

  }

}


