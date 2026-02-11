import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { APIService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: FormGroup

  constructor(private fb: FormBuilder, private api: APIService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required, Validators.pattern('[a-zA-Z0-9 ]*')]
    })
  }

  login() {

    const email = this.loginForm.value.email
    const password = this.loginForm.value.password

    this.api.loginUserApi({ email, password }).subscribe({
      next: ((res: any) => {
        console.log(res)
        sessionStorage.setItem("user", JSON.stringify(res.user))
        sessionStorage.setItem("token", res.token)

        if (res.user.role == "user") {
          this.router.navigateByUrl('/')
        }
        else {
          this.router.navigateByUrl("/admin")
        }


      }),
      error: ((reason: any) => {
        console.log(reason)

      })
    })

  }

}
