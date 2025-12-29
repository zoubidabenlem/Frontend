import { Component } from '@angular/core';
import {UserModel} from "../models/user.model";
import {Router} from "@angular/router";
import {AuthService} from "../services/auth.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  error : number = 0;
  user = new UserModel();
  constructor(private authService: AuthService,private router: Router) {

  }
  onLoggedin(): void {
    let isValidUser : boolean = this.authService.SignIn(this.user);
    if (isValidUser)
      this.router.navigate(['/calendar']);
    else
      this.error = 1;
  }
}
